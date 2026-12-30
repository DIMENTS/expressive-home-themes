// node_modules/@material/material-color-utilities/utils/math_utils.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function signum(num) {
	if (num < 0) return -1;
	else if (num === 0) return 0;
	else return 1;
}
function lerp(start, stop, amount) {
	return (1 - amount) * start + amount * stop;
}
function clampInt(min, max, input) {
	if (input < min) return min;
	else if (input > max) return max;
	return input;
}
function clampDouble(min, max, input) {
	if (input < min) return min;
	else if (input > max) return max;
	return input;
}
function sanitizeDegreesInt(degrees) {
	degrees = degrees % 360;
	if (degrees < 0) degrees = degrees + 360;
	return degrees;
}
function sanitizeDegreesDouble(degrees) {
	degrees = degrees % 360;
	if (degrees < 0) degrees = degrees + 360;
	return degrees;
}
function rotationDirection(from, to) {
	return sanitizeDegreesDouble(to - from) <= 180 ? 1 : -1;
}
function differenceDegrees(a, b) {
	return 180 - Math.abs(Math.abs(a - b) - 180);
}
function matrixMultiply(row, matrix) {
	return [
		row[0] * matrix[0][0] + row[1] * matrix[0][1] + row[2] * matrix[0][2],
		row[0] * matrix[1][0] + row[1] * matrix[1][1] + row[2] * matrix[1][2],
		row[0] * matrix[2][0] + row[1] * matrix[2][1] + row[2] * matrix[2][2]
	];
}
// node_modules/@material/material-color-utilities/utils/color_utils.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var SRGB_TO_XYZ = [
	[
		.41233895,
		.35762064,
		.18051042
	],
	[
		.2126,
		.7152,
		.0722
	],
	[
		.01932141,
		.11916382,
		.95034478
	]
];
var XYZ_TO_SRGB = [
	[
		3.2413774792388685,
		-1.5376652402851851,
		-.49885366846268053
	],
	[
		-.9691452513005321,
		1.8758853451067872,
		.04156585616912061
	],
	[
		.05562093689691305,
		-.20395524564742123,
		1.0571799111220335
	]
];
var WHITE_POINT_D65 = [
	95.047,
	100,
	108.883
];
function argbFromRgb(red, green, blue) {
	return (255 << 24 | (red & 255) << 16 | (green & 255) << 8 | blue & 255) >>> 0;
}
function argbFromLinrgb(linrgb) {
	return argbFromRgb(delinearized(linrgb[0]), delinearized(linrgb[1]), delinearized(linrgb[2]));
}
function alphaFromArgb(argb) {
	return argb >> 24 & 255;
}
function redFromArgb(argb) {
	return argb >> 16 & 255;
}
function greenFromArgb(argb) {
	return argb >> 8 & 255;
}
function blueFromArgb(argb) {
	return argb & 255;
}
function argbFromXyz(x, y, z) {
	const matrix = XYZ_TO_SRGB;
	const linearR = matrix[0][0] * x + matrix[0][1] * y + matrix[0][2] * z;
	const linearG = matrix[1][0] * x + matrix[1][1] * y + matrix[1][2] * z;
	const linearB = matrix[2][0] * x + matrix[2][1] * y + matrix[2][2] * z;
	return argbFromRgb(delinearized(linearR), delinearized(linearG), delinearized(linearB));
}
function xyzFromArgb(argb) {
	return matrixMultiply([
		linearized(redFromArgb(argb)),
		linearized(greenFromArgb(argb)),
		linearized(blueFromArgb(argb))
	], SRGB_TO_XYZ);
}
function labFromArgb(argb) {
	const linearR = linearized(redFromArgb(argb));
	const linearG = linearized(greenFromArgb(argb));
	const linearB = linearized(blueFromArgb(argb));
	const matrix = SRGB_TO_XYZ;
	const x = matrix[0][0] * linearR + matrix[0][1] * linearG + matrix[0][2] * linearB;
	const y = matrix[1][0] * linearR + matrix[1][1] * linearG + matrix[1][2] * linearB;
	const z = matrix[2][0] * linearR + matrix[2][1] * linearG + matrix[2][2] * linearB;
	const whitePoint = WHITE_POINT_D65;
	const xNormalized = x / whitePoint[0];
	const yNormalized = y / whitePoint[1];
	const zNormalized = z / whitePoint[2];
	const fx = labF(xNormalized);
	const fy = labF(yNormalized);
	const fz = labF(zNormalized);
	return [
		116 * fy - 16,
		500 * (fx - fy),
		200 * (fy - fz)
	];
}
function argbFromLstar(lstar) {
	const component = delinearized(yFromLstar(lstar));
	return argbFromRgb(component, component, component);
}
function lstarFromArgb(argb) {
	const y = xyzFromArgb(argb)[1];
	return 116 * labF(y / 100) - 16;
}
function yFromLstar(lstar) {
	return 100 * labInvf((lstar + 16) / 116);
}
function lstarFromY(y) {
	return labF(y / 100) * 116 - 16;
}
function linearized(rgbComponent) {
	const normalized = rgbComponent / 255;
	if (normalized <= .040449936) return normalized / 12.92 * 100;
	else return Math.pow((normalized + .055) / 1.055, 2.4) * 100;
}
function delinearized(rgbComponent) {
	const normalized = rgbComponent / 100;
	let delinearized = 0;
	if (normalized <= .0031308) delinearized = normalized * 12.92;
	else delinearized = 1.055 * Math.pow(normalized, 1 / 2.4) - .055;
	return clampInt(0, 255, Math.round(delinearized * 255));
}
function whitePointD65() {
	return WHITE_POINT_D65;
}
function labF(t) {
	const e = 216 / 24389;
	const kappa = 24389 / 27;
	if (t > e) return Math.pow(t, 1 / 3);
	else return (kappa * t + 16) / 116;
}
function labInvf(ft) {
	const e = 216 / 24389;
	const kappa = 24389 / 27;
	const ft3 = ft * ft * ft;
	if (ft3 > e) return ft3;
	else return (116 * ft - 16) / kappa;
}
// node_modules/@material/material-color-utilities/hct/viewing_conditions.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var ViewingConditions = class ViewingConditions {
	static make(whitePoint = whitePointD65(), adaptingLuminance = 200 / Math.PI * yFromLstar(50) / 100, backgroundLstar = 50, surround = 2, discountingIlluminant = false) {
		const xyz = whitePoint;
		const rW = xyz[0] * .401288 + xyz[1] * .650173 + xyz[2] * -.051461;
		const gW = xyz[0] * -.250268 + xyz[1] * 1.204414 + xyz[2] * .045854;
		const bW = xyz[0] * -.002079 + xyz[1] * .048952 + xyz[2] * .953127;
		const f = .8 + surround / 10;
		const c = f >= .9 ? lerp(.59, .69, (f - .9) * 10) : lerp(.525, .59, (f - .8) * 10);
		let d = discountingIlluminant ? 1 : f * (1 - 1 / 3.6 * Math.exp((-adaptingLuminance - 42) / 92));
		d = d > 1 ? 1 : d < 0 ? 0 : d;
		const nc = f;
		const rgbD = [
			d * (100 / rW) + 1 - d,
			d * (100 / gW) + 1 - d,
			d * (100 / bW) + 1 - d
		];
		const k = 1 / (5 * adaptingLuminance + 1);
		const k4 = k * k * k * k;
		const k4F = 1 - k4;
		const fl = k4 * adaptingLuminance + .1 * k4F * k4F * Math.cbrt(5 * adaptingLuminance);
		const n = yFromLstar(backgroundLstar) / whitePoint[1];
		const z = 1.48 + Math.sqrt(n);
		const nbb = .725 / Math.pow(n, .2);
		const ncb = nbb;
		const rgbAFactors = [
			Math.pow(fl * rgbD[0] * rW / 100, .42),
			Math.pow(fl * rgbD[1] * gW / 100, .42),
			Math.pow(fl * rgbD[2] * bW / 100, .42)
		];
		const rgbA = [
			400 * rgbAFactors[0] / (rgbAFactors[0] + 27.13),
			400 * rgbAFactors[1] / (rgbAFactors[1] + 27.13),
			400 * rgbAFactors[2] / (rgbAFactors[2] + 27.13)
		];
		const aw = (2 * rgbA[0] + rgbA[1] + .05 * rgbA[2]) * nbb;
		return new ViewingConditions(n, aw, nbb, ncb, c, nc, rgbD, fl, Math.pow(fl, .25), z);
	}
	constructor(n, aw, nbb, ncb, c, nc, rgbD, fl, fLRoot, z) {
		this.n = n;
		this.aw = aw;
		this.nbb = nbb;
		this.ncb = ncb;
		this.c = c;
		this.nc = nc;
		this.rgbD = rgbD;
		this.fl = fl;
		this.fLRoot = fLRoot;
		this.z = z;
	}
};
ViewingConditions.DEFAULT = ViewingConditions.make();
// node_modules/@material/material-color-utilities/hct/cam16.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var Cam16 = class Cam16 {
	constructor(hue, chroma, j, q, m, s, jstar, astar, bstar) {
		this.hue = hue;
		this.chroma = chroma;
		this.j = j;
		this.q = q;
		this.m = m;
		this.s = s;
		this.jstar = jstar;
		this.astar = astar;
		this.bstar = bstar;
	}
	distance(other) {
		const dJ = this.jstar - other.jstar;
		const dA = this.astar - other.astar;
		const dB = this.bstar - other.bstar;
		const dEPrime = Math.sqrt(dJ * dJ + dA * dA + dB * dB);
		return 1.41 * Math.pow(dEPrime, .63);
	}
	static fromInt(argb) {
		return Cam16.fromIntInViewingConditions(argb, ViewingConditions.DEFAULT);
	}
	static fromIntInViewingConditions(argb, viewingConditions) {
		const red = (argb & 16711680) >> 16;
		const green = (argb & 65280) >> 8;
		const blue = argb & 255;
		const redL = linearized(red);
		const greenL = linearized(green);
		const blueL = linearized(blue);
		const x = .41233895 * redL + .35762064 * greenL + .18051042 * blueL;
		const y = .2126 * redL + .7152 * greenL + .0722 * blueL;
		const z = .01932141 * redL + .11916382 * greenL + .95034478 * blueL;
		const rC = .401288 * x + .650173 * y - .051461 * z;
		const gC = -.250268 * x + 1.204414 * y + .045854 * z;
		const bC = -.002079 * x + .048952 * y + .953127 * z;
		const rD = viewingConditions.rgbD[0] * rC;
		const gD = viewingConditions.rgbD[1] * gC;
		const bD = viewingConditions.rgbD[2] * bC;
		const rAF = Math.pow(viewingConditions.fl * Math.abs(rD) / 100, .42);
		const gAF = Math.pow(viewingConditions.fl * Math.abs(gD) / 100, .42);
		const bAF = Math.pow(viewingConditions.fl * Math.abs(bD) / 100, .42);
		const rA = signum(rD) * 400 * rAF / (rAF + 27.13);
		const gA = signum(gD) * 400 * gAF / (gAF + 27.13);
		const bA = signum(bD) * 400 * bAF / (bAF + 27.13);
		const a = (11 * rA + -12 * gA + bA) / 11;
		const b = (rA + gA - 2 * bA) / 9;
		const u = (20 * rA + 20 * gA + 21 * bA) / 20;
		const p2 = (40 * rA + 20 * gA + bA) / 20;
		const hue = sanitizeDegreesDouble(Math.atan2(b, a) * 180 / Math.PI);
		const hueRadians = hue * Math.PI / 180;
		const ac = p2 * viewingConditions.nbb;
		const j = 100 * Math.pow(ac / viewingConditions.aw, viewingConditions.c * viewingConditions.z);
		const q = 4 / viewingConditions.c * Math.sqrt(j / 100) * (viewingConditions.aw + 4) * viewingConditions.fLRoot;
		const huePrime = hue < 20.14 ? hue + 360 : hue;
		const t = 5e4 / 13 * (.25 * (Math.cos(huePrime * Math.PI / 180 + 2) + 3.8)) * viewingConditions.nc * viewingConditions.ncb * Math.sqrt(a * a + b * b) / (u + .305);
		const alpha = Math.pow(t, .9) * Math.pow(1.64 - Math.pow(.29, viewingConditions.n), .73);
		const c = alpha * Math.sqrt(j / 100);
		const m = c * viewingConditions.fLRoot;
		const s = 50 * Math.sqrt(alpha * viewingConditions.c / (viewingConditions.aw + 4));
		const jstar = (1 + 100 * .007) * j / (1 + .007 * j);
		const mstar = 1 / .0228 * Math.log(1 + .0228 * m);
		const astar = mstar * Math.cos(hueRadians);
		const bstar = mstar * Math.sin(hueRadians);
		return new Cam16(hue, c, j, q, m, s, jstar, astar, bstar);
	}
	static fromJch(j, c, h) {
		return Cam16.fromJchInViewingConditions(j, c, h, ViewingConditions.DEFAULT);
	}
	static fromJchInViewingConditions(j, c, h, viewingConditions) {
		const q = 4 / viewingConditions.c * Math.sqrt(j / 100) * (viewingConditions.aw + 4) * viewingConditions.fLRoot;
		const m = c * viewingConditions.fLRoot;
		const alpha = c / Math.sqrt(j / 100);
		const s = 50 * Math.sqrt(alpha * viewingConditions.c / (viewingConditions.aw + 4));
		const hueRadians = h * Math.PI / 180;
		const jstar = (1 + 100 * .007) * j / (1 + .007 * j);
		const mstar = 1 / .0228 * Math.log(1 + .0228 * m);
		const astar = mstar * Math.cos(hueRadians);
		const bstar = mstar * Math.sin(hueRadians);
		return new Cam16(h, c, j, q, m, s, jstar, astar, bstar);
	}
	static fromUcs(jstar, astar, bstar) {
		return Cam16.fromUcsInViewingConditions(jstar, astar, bstar, ViewingConditions.DEFAULT);
	}
	static fromUcsInViewingConditions(jstar, astar, bstar, viewingConditions) {
		const a = astar;
		const b = bstar;
		const m = Math.sqrt(a * a + b * b);
		const c = (Math.exp(m * .0228) - 1) / .0228 / viewingConditions.fLRoot;
		let h = Math.atan2(b, a) * (180 / Math.PI);
		if (h < 0) h += 360;
		const j = jstar / (1 - (jstar - 100) * .007);
		return Cam16.fromJchInViewingConditions(j, c, h, viewingConditions);
	}
	toInt() {
		return this.viewed(ViewingConditions.DEFAULT);
	}
	viewed(viewingConditions) {
		const alpha = this.chroma === 0 || this.j === 0 ? 0 : this.chroma / Math.sqrt(this.j / 100);
		const t = Math.pow(alpha / Math.pow(1.64 - Math.pow(.29, viewingConditions.n), .73), 1 / .9);
		const hRad = this.hue * Math.PI / 180;
		const eHue = .25 * (Math.cos(hRad + 2) + 3.8);
		const ac = viewingConditions.aw * Math.pow(this.j / 100, 1 / viewingConditions.c / viewingConditions.z);
		const p1 = eHue * (5e4 / 13) * viewingConditions.nc * viewingConditions.ncb;
		const p2 = ac / viewingConditions.nbb;
		const hSin = Math.sin(hRad);
		const hCos = Math.cos(hRad);
		const gamma = 23 * (p2 + .305) * t / (23 * p1 + 11 * t * hCos + 108 * t * hSin);
		const a = gamma * hCos;
		const b = gamma * hSin;
		const rA = (460 * p2 + 451 * a + 288 * b) / 1403;
		const gA = (460 * p2 - 891 * a - 261 * b) / 1403;
		const bA = (460 * p2 - 220 * a - 6300 * b) / 1403;
		const rCBase = Math.max(0, 27.13 * Math.abs(rA) / (400 - Math.abs(rA)));
		const rC = signum(rA) * (100 / viewingConditions.fl) * Math.pow(rCBase, 1 / .42);
		const gCBase = Math.max(0, 27.13 * Math.abs(gA) / (400 - Math.abs(gA)));
		const gC = signum(gA) * (100 / viewingConditions.fl) * Math.pow(gCBase, 1 / .42);
		const bCBase = Math.max(0, 27.13 * Math.abs(bA) / (400 - Math.abs(bA)));
		const bC = signum(bA) * (100 / viewingConditions.fl) * Math.pow(bCBase, 1 / .42);
		const rF = rC / viewingConditions.rgbD[0];
		const gF = gC / viewingConditions.rgbD[1];
		const bF = bC / viewingConditions.rgbD[2];
		return argbFromXyz(1.86206786 * rF - 1.01125463 * gF + .14918677 * bF, .38752654 * rF + .62144744 * gF - .00897398 * bF, -.0158415 * rF - .03412294 * gF + 1.04996444 * bF);
	}
	static fromXyzInViewingConditions(x, y, z, viewingConditions) {
		const rC = .401288 * x + .650173 * y - .051461 * z;
		const gC = -.250268 * x + 1.204414 * y + .045854 * z;
		const bC = -.002079 * x + .048952 * y + .953127 * z;
		const rD = viewingConditions.rgbD[0] * rC;
		const gD = viewingConditions.rgbD[1] * gC;
		const bD = viewingConditions.rgbD[2] * bC;
		const rAF = Math.pow(viewingConditions.fl * Math.abs(rD) / 100, .42);
		const gAF = Math.pow(viewingConditions.fl * Math.abs(gD) / 100, .42);
		const bAF = Math.pow(viewingConditions.fl * Math.abs(bD) / 100, .42);
		const rA = signum(rD) * 400 * rAF / (rAF + 27.13);
		const gA = signum(gD) * 400 * gAF / (gAF + 27.13);
		const bA = signum(bD) * 400 * bAF / (bAF + 27.13);
		const a = (11 * rA + -12 * gA + bA) / 11;
		const b = (rA + gA - 2 * bA) / 9;
		const u = (20 * rA + 20 * gA + 21 * bA) / 20;
		const p2 = (40 * rA + 20 * gA + bA) / 20;
		const atanDegrees = Math.atan2(b, a) * 180 / Math.PI;
		const hue = atanDegrees < 0 ? atanDegrees + 360 : atanDegrees >= 360 ? atanDegrees - 360 : atanDegrees;
		const hueRadians = hue * Math.PI / 180;
		const ac = p2 * viewingConditions.nbb;
		const J = 100 * Math.pow(ac / viewingConditions.aw, viewingConditions.c * viewingConditions.z);
		const Q = 4 / viewingConditions.c * Math.sqrt(J / 100) * (viewingConditions.aw + 4) * viewingConditions.fLRoot;
		const huePrime = hue < 20.14 ? hue + 360 : hue;
		const t = 5e4 / 13 * (1 / 4 * (Math.cos(huePrime * Math.PI / 180 + 2) + 3.8)) * viewingConditions.nc * viewingConditions.ncb * Math.sqrt(a * a + b * b) / (u + .305);
		const alpha = Math.pow(t, .9) * Math.pow(1.64 - Math.pow(.29, viewingConditions.n), .73);
		const C = alpha * Math.sqrt(J / 100);
		const M = C * viewingConditions.fLRoot;
		const s = 50 * Math.sqrt(alpha * viewingConditions.c / (viewingConditions.aw + 4));
		const jstar = (1 + 100 * .007) * J / (1 + .007 * J);
		const mstar = Math.log(1 + .0228 * M) / .0228;
		const astar = mstar * Math.cos(hueRadians);
		const bstar = mstar * Math.sin(hueRadians);
		return new Cam16(hue, C, J, Q, M, s, jstar, astar, bstar);
	}
	xyzInViewingConditions(viewingConditions) {
		const alpha = this.chroma === 0 || this.j === 0 ? 0 : this.chroma / Math.sqrt(this.j / 100);
		const t = Math.pow(alpha / Math.pow(1.64 - Math.pow(.29, viewingConditions.n), .73), 1 / .9);
		const hRad = this.hue * Math.PI / 180;
		const eHue = .25 * (Math.cos(hRad + 2) + 3.8);
		const ac = viewingConditions.aw * Math.pow(this.j / 100, 1 / viewingConditions.c / viewingConditions.z);
		const p1 = eHue * (5e4 / 13) * viewingConditions.nc * viewingConditions.ncb;
		const p2 = ac / viewingConditions.nbb;
		const hSin = Math.sin(hRad);
		const hCos = Math.cos(hRad);
		const gamma = 23 * (p2 + .305) * t / (23 * p1 + 11 * t * hCos + 108 * t * hSin);
		const a = gamma * hCos;
		const b = gamma * hSin;
		const rA = (460 * p2 + 451 * a + 288 * b) / 1403;
		const gA = (460 * p2 - 891 * a - 261 * b) / 1403;
		const bA = (460 * p2 - 220 * a - 6300 * b) / 1403;
		const rCBase = Math.max(0, 27.13 * Math.abs(rA) / (400 - Math.abs(rA)));
		const rC = signum(rA) * (100 / viewingConditions.fl) * Math.pow(rCBase, 1 / .42);
		const gCBase = Math.max(0, 27.13 * Math.abs(gA) / (400 - Math.abs(gA)));
		const gC = signum(gA) * (100 / viewingConditions.fl) * Math.pow(gCBase, 1 / .42);
		const bCBase = Math.max(0, 27.13 * Math.abs(bA) / (400 - Math.abs(bA)));
		const bC = signum(bA) * (100 / viewingConditions.fl) * Math.pow(bCBase, 1 / .42);
		const rF = rC / viewingConditions.rgbD[0];
		const gF = gC / viewingConditions.rgbD[1];
		const bF = bC / viewingConditions.rgbD[2];
		return [
			1.86206786 * rF - 1.01125463 * gF + .14918677 * bF,
			.38752654 * rF + .62144744 * gF - .00897398 * bF,
			-.0158415 * rF - .03412294 * gF + 1.04996444 * bF
		];
	}
};
// node_modules/@material/material-color-utilities/hct/hct_solver.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var HctSolver = class HctSolver {
	static sanitizeRadians(angle) {
		return (angle + Math.PI * 8) % (Math.PI * 2);
	}
	static trueDelinearized(rgbComponent) {
		const normalized = rgbComponent / 100;
		let delinearized = 0;
		if (normalized <= .0031308) delinearized = normalized * 12.92;
		else delinearized = 1.055 * Math.pow(normalized, 1 / 2.4) - .055;
		return delinearized * 255;
	}
	static chromaticAdaptation(component) {
		const af = Math.pow(Math.abs(component), .42);
		return signum(component) * 400 * af / (af + 27.13);
	}
	static hueOf(linrgb) {
		const scaledDiscount = matrixMultiply(linrgb, HctSolver.SCALED_DISCOUNT_FROM_LINRGB);
		const rA = HctSolver.chromaticAdaptation(scaledDiscount[0]);
		const gA = HctSolver.chromaticAdaptation(scaledDiscount[1]);
		const bA = HctSolver.chromaticAdaptation(scaledDiscount[2]);
		const a = (11 * rA + -12 * gA + bA) / 11;
		const b = (rA + gA - 2 * bA) / 9;
		return Math.atan2(b, a);
	}
	static areInCyclicOrder(a, b, c) {
		return HctSolver.sanitizeRadians(b - a) < HctSolver.sanitizeRadians(c - a);
	}
	static intercept(source, mid, target) {
		return (mid - source) / (target - source);
	}
	static lerpPoint(source, t, target) {
		return [
			source[0] + (target[0] - source[0]) * t,
			source[1] + (target[1] - source[1]) * t,
			source[2] + (target[2] - source[2]) * t
		];
	}
	static setCoordinate(source, coordinate, target, axis) {
		const t = HctSolver.intercept(source[axis], coordinate, target[axis]);
		return HctSolver.lerpPoint(source, t, target);
	}
	static isBounded(x) {
		return 0 <= x && x <= 100;
	}
	static nthVertex(y, n) {
		const kR = HctSolver.Y_FROM_LINRGB[0];
		const kG = HctSolver.Y_FROM_LINRGB[1];
		const kB = HctSolver.Y_FROM_LINRGB[2];
		const coordA = n % 4 <= 1 ? 0 : 100;
		const coordB = n % 2 === 0 ? 0 : 100;
		if (n < 4) {
			const g = coordA;
			const b = coordB;
			const r = (y - g * kG - b * kB) / kR;
			if (HctSolver.isBounded(r)) return [
				r,
				g,
				b
			];
			else return [
				-1,
				-1,
				-1
			];
		} else if (n < 8) {
			const b = coordA;
			const r = coordB;
			const g = (y - r * kR - b * kB) / kG;
			if (HctSolver.isBounded(g)) return [
				r,
				g,
				b
			];
			else return [
				-1,
				-1,
				-1
			];
		} else {
			const r = coordA;
			const g = coordB;
			const b = (y - r * kR - g * kG) / kB;
			if (HctSolver.isBounded(b)) return [
				r,
				g,
				b
			];
			else return [
				-1,
				-1,
				-1
			];
		}
	}
	static bisectToSegment(y, targetHue) {
		let left = [
			-1,
			-1,
			-1
		];
		let right = left;
		let leftHue = 0;
		let rightHue = 0;
		let initialized = false;
		let uncut = true;
		for (let n = 0; n < 12; n++) {
			const mid = HctSolver.nthVertex(y, n);
			if (mid[0] < 0) continue;
			const midHue = HctSolver.hueOf(mid);
			if (!initialized) {
				left = mid;
				right = mid;
				leftHue = midHue;
				rightHue = midHue;
				initialized = true;
				continue;
			}
			if (uncut || HctSolver.areInCyclicOrder(leftHue, midHue, rightHue)) {
				uncut = false;
				if (HctSolver.areInCyclicOrder(leftHue, targetHue, midHue)) {
					right = mid;
					rightHue = midHue;
				} else {
					left = mid;
					leftHue = midHue;
				}
			}
		}
		return [left, right];
	}
	static midpoint(a, b) {
		return [
			(a[0] + b[0]) / 2,
			(a[1] + b[1]) / 2,
			(a[2] + b[2]) / 2
		];
	}
	static criticalPlaneBelow(x) {
		return Math.floor(x - .5);
	}
	static criticalPlaneAbove(x) {
		return Math.ceil(x - .5);
	}
	static bisectToLimit(y, targetHue) {
		const segment = HctSolver.bisectToSegment(y, targetHue);
		let left = segment[0];
		let leftHue = HctSolver.hueOf(left);
		let right = segment[1];
		for (let axis = 0; axis < 3; axis++) if (left[axis] !== right[axis]) {
			let lPlane = -1;
			let rPlane = 255;
			if (left[axis] < right[axis]) {
				lPlane = HctSolver.criticalPlaneBelow(HctSolver.trueDelinearized(left[axis]));
				rPlane = HctSolver.criticalPlaneAbove(HctSolver.trueDelinearized(right[axis]));
			} else {
				lPlane = HctSolver.criticalPlaneAbove(HctSolver.trueDelinearized(left[axis]));
				rPlane = HctSolver.criticalPlaneBelow(HctSolver.trueDelinearized(right[axis]));
			}
			for (let i = 0; i < 8; i++) if (Math.abs(rPlane - lPlane) <= 1) break;
			else {
				const mPlane = Math.floor((lPlane + rPlane) / 2);
				const midPlaneCoordinate = HctSolver.CRITICAL_PLANES[mPlane];
				const mid = HctSolver.setCoordinate(left, midPlaneCoordinate, right, axis);
				const midHue = HctSolver.hueOf(mid);
				if (HctSolver.areInCyclicOrder(leftHue, targetHue, midHue)) {
					right = mid;
					rPlane = mPlane;
				} else {
					left = mid;
					leftHue = midHue;
					lPlane = mPlane;
				}
			}
		}
		return HctSolver.midpoint(left, right);
	}
	static inverseChromaticAdaptation(adapted) {
		const adaptedAbs = Math.abs(adapted);
		const base = Math.max(0, 27.13 * adaptedAbs / (400 - adaptedAbs));
		return signum(adapted) * Math.pow(base, 1 / .42);
	}
	static findResultByJ(hueRadians, chroma, y) {
		let j = Math.sqrt(y) * 11;
		const viewingConditions = ViewingConditions.DEFAULT;
		const tInnerCoeff = 1 / Math.pow(1.64 - Math.pow(.29, viewingConditions.n), .73);
		const p1 = .25 * (Math.cos(hueRadians + 2) + 3.8) * (5e4 / 13) * viewingConditions.nc * viewingConditions.ncb;
		const hSin = Math.sin(hueRadians);
		const hCos = Math.cos(hueRadians);
		for (let iterationRound = 0; iterationRound < 5; iterationRound++) {
			const jNormalized = j / 100;
			const alpha = chroma === 0 || j === 0 ? 0 : chroma / Math.sqrt(jNormalized);
			const t = Math.pow(alpha * tInnerCoeff, 1 / .9);
			const p2 = viewingConditions.aw * Math.pow(jNormalized, 1 / viewingConditions.c / viewingConditions.z) / viewingConditions.nbb;
			const gamma = 23 * (p2 + .305) * t / (23 * p1 + 11 * t * hCos + 108 * t * hSin);
			const a = gamma * hCos;
			const b = gamma * hSin;
			const rA = (460 * p2 + 451 * a + 288 * b) / 1403;
			const gA = (460 * p2 - 891 * a - 261 * b) / 1403;
			const bA = (460 * p2 - 220 * a - 6300 * b) / 1403;
			const linrgb = matrixMultiply([
				HctSolver.inverseChromaticAdaptation(rA),
				HctSolver.inverseChromaticAdaptation(gA),
				HctSolver.inverseChromaticAdaptation(bA)
			], HctSolver.LINRGB_FROM_SCALED_DISCOUNT);
			if (linrgb[0] < 0 || linrgb[1] < 0 || linrgb[2] < 0) return 0;
			const kR = HctSolver.Y_FROM_LINRGB[0];
			const kG = HctSolver.Y_FROM_LINRGB[1];
			const kB = HctSolver.Y_FROM_LINRGB[2];
			const fnj = kR * linrgb[0] + kG * linrgb[1] + kB * linrgb[2];
			if (fnj <= 0) return 0;
			if (iterationRound === 4 || Math.abs(fnj - y) < .002) {
				if (linrgb[0] > 100.01 || linrgb[1] > 100.01 || linrgb[2] > 100.01) return 0;
				return argbFromLinrgb(linrgb);
			}
			j = j - (fnj - y) * j / (2 * fnj);
		}
		return 0;
	}
	static solveToInt(hueDegrees, chroma, lstar) {
		if (chroma < 1e-4 || lstar < 1e-4 || lstar > 99.9999) return argbFromLstar(lstar);
		hueDegrees = sanitizeDegreesDouble(hueDegrees);
		const hueRadians = hueDegrees / 180 * Math.PI;
		const y = yFromLstar(lstar);
		const exactAnswer = HctSolver.findResultByJ(hueRadians, chroma, y);
		if (exactAnswer !== 0) return exactAnswer;
		return argbFromLinrgb(HctSolver.bisectToLimit(y, hueRadians));
	}
	static solveToCam(hueDegrees, chroma, lstar) {
		return Cam16.fromInt(HctSolver.solveToInt(hueDegrees, chroma, lstar));
	}
};
HctSolver.SCALED_DISCOUNT_FROM_LINRGB = [
	[
		.001200833568784504,
		.002389694492170889,
		.0002795742885861124
	],
	[
		.0005891086651375999,
		.0029785502573438758,
		.0003270666104008398
	],
	[
		.00010146692491640572,
		.0005364214359186694,
		.0032979401770712076
	]
];
HctSolver.LINRGB_FROM_SCALED_DISCOUNT = [
	[
		1373.2198709594231,
		-1100.4251190754821,
		-7.278681089101213
	],
	[
		-271.815969077903,
		559.6580465940733,
		-32.46047482791194
	],
	[
		1.9622899599665666,
		-57.173814538844006,
		308.7233197812385
	]
];
HctSolver.Y_FROM_LINRGB = [
	.2126,
	.7152,
	.0722
];
HctSolver.CRITICAL_PLANES = [
	.015176349177441876,
	.045529047532325624,
	.07588174588720938,
	.10623444424209313,
	.13658714259697685,
	.16693984095186062,
	.19729253930674434,
	.2276452376616281,
	.2579979360165119,
	.28835063437139563,
	.3188300904430532,
	.350925934958123,
	.3848314933096426,
	.42057480301049466,
	.458183274052838,
	.4976837250274023,
	.5391024159806381,
	.5824650784040898,
	.6277969426914107,
	.6751227633498623,
	.7244668422128921,
	.775853049866786,
	.829304845476233,
	.8848452951698498,
	.942497089126609,
	1.0022825574869039,
	1.0642236851973577,
	1.1283421258858297,
	1.1946592148522128,
	1.2631959812511864,
	1.3339731595349034,
	1.407011200216447,
	1.4823302800086415,
	1.5599503113873272,
	1.6398909516233677,
	1.7221716113234105,
	1.8068114625156377,
	1.8938294463134073,
	1.9832442801866852,
	2.075074464868551,
	2.1693382909216234,
	2.2660538449872063,
	2.36523901573795,
	2.4669114995532007,
	2.5710888059345764,
	2.6777882626779785,
	2.7870270208169257,
	2.898822059350997,
	3.0131901897720907,
	3.1301480604002863,
	3.2497121605402226,
	3.3718988244681087,
	3.4967242352587946,
	3.624204428461639,
	3.754355295633311,
	3.887192587735158,
	4.022731918402185,
	4.160988767090289,
	4.301978482107941,
	4.445716283538092,
	4.592217266055746,
	4.741496401646282,
	4.893568542229298,
	5.048448422192488,
	5.20615066083972,
	5.3666897647573375,
	5.5300801301023865,
	5.696336044816294,
	5.865471690767354,
	6.037501145825082,
	6.212438385869475,
	6.390297286737924,
	6.571091626112461,
	6.7548350853498045,
	6.941541251256611,
	7.131223617812143,
	7.323895587840543,
	7.5195704746346665,
	7.7182615035334345,
	7.919981813454504,
	8.124744458384042,
	8.332562408825165,
	8.543448553206703,
	8.757415699253682,
	8.974476575321063,
	9.194643831691977,
	9.417930041841839,
	9.644347703669503,
	9.873909240696694,
	10.106627003236781,
	10.342513269534024,
	10.58158024687427,
	10.8238400726681,
	11.069304815507364,
	11.317986476196008,
	11.569896988756009,
	11.825048221409341,
	12.083451977536606,
	12.345119996613247,
	12.610063955123938,
	12.878295467455942,
	13.149826086772048,
	13.42466730586372,
	13.702830557985108,
	13.984327217668513,
	14.269168601521828,
	14.55736596900856,
	14.848930523210871,
	15.143873411576273,
	15.44220572664832,
	15.743938506781891,
	16.04908273684337,
	16.35764934889634,
	16.66964922287304,
	16.985093187232053,
	17.30399201960269,
	17.62635644741625,
	17.95219714852476,
	18.281524751807332,
	18.614349837764564,
	18.95068293910138,
	19.290534541298456,
	19.633915083172692,
	19.98083495742689,
	20.331304511189067,
	20.685334046541502,
	21.042933821039977,
	21.404114048223256,
	21.76888489811322,
	22.137256497705877,
	22.50923893145328,
	22.884842241736916,
	23.264076429332462,
	23.6469514538663,
	24.033477234264016,
	24.42366364919083,
	24.817520537484558,
	25.21505769858089,
	25.61628489293138,
	26.021211842414342,
	26.429848230738664,
	26.842203703840827,
	27.258287870275353,
	27.678110301598522,
	28.10168053274597,
	28.529008062403893,
	28.96010235337422,
	29.39497283293396,
	29.83362889318845,
	30.276079891419332,
	30.722335150426627,
	31.172403958865512,
	31.62629557157785,
	32.08401920991837,
	32.54558406207592,
	33.010999283389665,
	33.4802739966603,
	33.953417292456834,
	34.430438229418264,
	34.911345834551085,
	35.39614910352207,
	35.88485700094671,
	36.37747846067349,
	36.87402238606382,
	37.37449765026789,
	37.87891309649659,
	38.38727753828926,
	38.89959975977785,
	39.41588851594697,
	39.93615253289054,
	40.460400508064545,
	40.98864111053629,
	41.520882981230194,
	42.05713473317016,
	42.597404951718396,
	43.141702194811224,
	43.6900349931913,
	44.24241185063697,
	44.798841244188324,
	45.35933162437017,
	45.92389141541209,
	46.49252901546552,
	47.065252796817916,
	47.64207110610409,
	48.22299226451468,
	48.808024568002054,
	49.3971762874833,
	49.9904556690408,
	50.587870934119984,
	51.189430279724725,
	51.79514187861014,
	52.40501387947288,
	53.0190544071392,
	53.637271562750364,
	54.259673423945976,
	54.88626804504493,
	55.517063457223934,
	56.15206766869424,
	56.79128866487574,
	57.43473440856916,
	58.08241284012621,
	58.734331877617365,
	59.39049941699807,
	60.05092333227251,
	60.715611475655585,
	61.38457167773311,
	62.057811747619894,
	62.7353394731159,
	63.417162620860914,
	64.10328893648692,
	64.79372614476921,
	65.48848194977529,
	66.18756403501224,
	66.89098006357258,
	67.59873767827808,
	68.31084450182222,
	69.02730813691093,
	69.74813616640164,
	70.47333615344107,
	71.20291564160104,
	71.93688215501312,
	72.67524319850172,
	73.41800625771542,
	74.16517879925733,
	74.9167682708136,
	75.67278210128072,
	76.43322770089146,
	77.1981124613393,
	77.96744375590167,
	78.74122893956174,
	79.51947534912904,
	80.30219030335869,
	81.08938110306934,
	81.88105503125999,
	82.67721935322541,
	83.4778813166706,
	84.28304815182372,
	85.09272707154808,
	85.90692527145302,
	86.72564993000343,
	87.54890820862819,
	88.3767072518277,
	89.2090541872801,
	90.04595612594655,
	90.88742016217518,
	91.73345337380438,
	92.58406282226491,
	93.43925555268066,
	94.29903859396902,
	95.16341895893969,
	96.03240364439274,
	96.9059996312159,
	97.78421388448044,
	98.6670533535366,
	99.55452497210776
];
// node_modules/@material/material-color-utilities/hct/hct.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var Hct = class Hct {
	static from(hue, chroma, tone) {
		return new Hct(HctSolver.solveToInt(hue, chroma, tone));
	}
	static fromInt(argb) {
		return new Hct(argb);
	}
	toInt() {
		return this.argb;
	}
	get hue() {
		return this.internalHue;
	}
	set hue(newHue) {
		this.setInternalState(HctSolver.solveToInt(newHue, this.internalChroma, this.internalTone));
	}
	get chroma() {
		return this.internalChroma;
	}
	set chroma(newChroma) {
		this.setInternalState(HctSolver.solveToInt(this.internalHue, newChroma, this.internalTone));
	}
	get tone() {
		return this.internalTone;
	}
	set tone(newTone) {
		this.setInternalState(HctSolver.solveToInt(this.internalHue, this.internalChroma, newTone));
	}
	setValue(propertyName, value) {
		this[propertyName] = value;
	}
	toString() {
		return `HCT(${this.hue.toFixed(0)}, ${this.chroma.toFixed(0)}, ${this.tone.toFixed(0)})`;
	}
	static isBlue(hue) {
		return hue >= 250 && hue < 270;
	}
	static isYellow(hue) {
		return hue >= 105 && hue < 125;
	}
	static isCyan(hue) {
		return hue >= 170 && hue < 207;
	}
	constructor(argb) {
		this.argb = argb;
		const cam = Cam16.fromInt(argb);
		this.internalHue = cam.hue;
		this.internalChroma = cam.chroma;
		this.internalTone = lstarFromArgb(argb);
		this.argb = argb;
	}
	setInternalState(argb) {
		const cam = Cam16.fromInt(argb);
		this.internalHue = cam.hue;
		this.internalChroma = cam.chroma;
		this.internalTone = lstarFromArgb(argb);
		this.argb = argb;
	}
	inViewingConditions(vc) {
		const viewedInVc = Cam16.fromInt(this.toInt()).xyzInViewingConditions(vc);
		const recastInVc = Cam16.fromXyzInViewingConditions(viewedInVc[0], viewedInVc[1], viewedInVc[2], ViewingConditions.make());
		return Hct.from(recastInVc.hue, recastInVc.chroma, lstarFromY(viewedInVc[1]));
	}
};
// node_modules/@material/material-color-utilities/blend/blend.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var Blend = class Blend {
	static harmonize(designColor, sourceColor) {
		const fromHct = Hct.fromInt(designColor);
		const toHct = Hct.fromInt(sourceColor);
		const differenceDegrees$2 = differenceDegrees(fromHct.hue, toHct.hue);
		const rotationDegrees = Math.min(differenceDegrees$2 * .5, 15);
		const outputHue = sanitizeDegreesDouble(fromHct.hue + rotationDegrees * rotationDirection(fromHct.hue, toHct.hue));
		return Hct.from(outputHue, fromHct.chroma, fromHct.tone).toInt();
	}
	static hctHue(from, to, amount) {
		const ucs = Blend.cam16Ucs(from, to, amount);
		const ucsCam = Cam16.fromInt(ucs);
		const fromCam = Cam16.fromInt(from);
		return Hct.from(ucsCam.hue, fromCam.chroma, lstarFromArgb(from)).toInt();
	}
	static cam16Ucs(from, to, amount) {
		const fromCam = Cam16.fromInt(from);
		const toCam = Cam16.fromInt(to);
		const fromJ = fromCam.jstar;
		const fromA = fromCam.astar;
		const fromB = fromCam.bstar;
		const toJ = toCam.jstar;
		const toA = toCam.astar;
		const toB = toCam.bstar;
		const jstar = fromJ + (toJ - fromJ) * amount;
		const astar = fromA + (toA - fromA) * amount;
		const bstar = fromB + (toB - fromB) * amount;
		return Cam16.fromUcs(jstar, astar, bstar).toInt();
	}
};
// node_modules/@material/material-color-utilities/contrast/contrast.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var Contrast = class Contrast {
	static ratioOfTones(toneA, toneB) {
		toneA = clampDouble(0, 100, toneA);
		toneB = clampDouble(0, 100, toneB);
		return Contrast.ratioOfYs(yFromLstar(toneA), yFromLstar(toneB));
	}
	static ratioOfYs(y1, y2) {
		const lighter = y1 > y2 ? y1 : y2;
		const darker = lighter === y2 ? y1 : y2;
		return (lighter + 5) / (darker + 5);
	}
	static lighter(tone, ratio) {
		if (tone < 0 || tone > 100) return -1;
		const darkY = yFromLstar(tone);
		const lightY = ratio * (darkY + 5) - 5;
		const realContrast = Contrast.ratioOfYs(lightY, darkY);
		const delta = Math.abs(realContrast - ratio);
		if (realContrast < ratio && delta > .04) return -1;
		const returnValue = lstarFromY(lightY) + .4;
		if (returnValue < 0 || returnValue > 100) return -1;
		return returnValue;
	}
	static darker(tone, ratio) {
		if (tone < 0 || tone > 100) return -1;
		const lightY = yFromLstar(tone);
		const darkY = (lightY + 5) / ratio - 5;
		const realContrast = Contrast.ratioOfYs(lightY, darkY);
		const delta = Math.abs(realContrast - ratio);
		if (realContrast < ratio && delta > .04) return -1;
		const returnValue = lstarFromY(darkY) - .4;
		if (returnValue < 0 || returnValue > 100) return -1;
		return returnValue;
	}
	static lighterUnsafe(tone, ratio) {
		const lighterSafe = Contrast.lighter(tone, ratio);
		return lighterSafe < 0 ? 100 : lighterSafe;
	}
	static darkerUnsafe(tone, ratio) {
		const darkerSafe = Contrast.darker(tone, ratio);
		return darkerSafe < 0 ? 0 : darkerSafe;
	}
};
// node_modules/@material/material-color-utilities/dislike/dislike_analyzer.js
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var DislikeAnalyzer = class DislikeAnalyzer {
	static isDisliked(hct) {
		const huePasses = Math.round(hct.hue) >= 90 && Math.round(hct.hue) <= 111;
		const chromaPasses = Math.round(hct.chroma) > 16;
		const tonePasses = Math.round(hct.tone) < 65;
		return huePasses && chromaPasses && tonePasses;
	}
	static fixIfDisliked(hct) {
		if (DislikeAnalyzer.isDisliked(hct)) return Hct.from(hct.hue, hct.chroma, 70);
		return hct;
	}
};
// node_modules/@material/material-color-utilities/dynamiccolor/dynamic_color.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function validateExtendedColor(originalColor, specVersion, extendedColor) {
	if (originalColor.name !== extendedColor.name) throw new Error(`Attempting to extend color ${originalColor.name} with color ${extendedColor.name} of different name for spec version ${specVersion}.`);
	if (originalColor.isBackground !== extendedColor.isBackground) throw new Error(`Attempting to extend color ${originalColor.name} as a ${originalColor.isBackground ? "background" : "foreground"} with color ${extendedColor.name} as a ${extendedColor.isBackground ? "background" : "foreground"} for spec version ${specVersion}.`);
}
function extendSpecVersion(originlColor, specVersion, extendedColor) {
	validateExtendedColor(originlColor, specVersion, extendedColor);
	return DynamicColor.fromPalette({
		name: originlColor.name,
		palette: (s) => s.specVersion === specVersion ? extendedColor.palette(s) : originlColor.palette(s),
		tone: (s) => s.specVersion === specVersion ? extendedColor.tone(s) : originlColor.tone(s),
		isBackground: originlColor.isBackground,
		chromaMultiplier: (s) => {
			const chromaMultiplier = s.specVersion === specVersion ? extendedColor.chromaMultiplier : originlColor.chromaMultiplier;
			return chromaMultiplier !== void 0 ? chromaMultiplier(s) : 1;
		},
		background: (s) => {
			const background = s.specVersion === specVersion ? extendedColor.background : originlColor.background;
			return background !== void 0 ? background(s) : void 0;
		},
		secondBackground: (s) => {
			const secondBackground = s.specVersion === specVersion ? extendedColor.secondBackground : originlColor.secondBackground;
			return secondBackground !== void 0 ? secondBackground(s) : void 0;
		},
		contrastCurve: (s) => {
			const contrastCurve = s.specVersion === specVersion ? extendedColor.contrastCurve : originlColor.contrastCurve;
			return contrastCurve !== void 0 ? contrastCurve(s) : void 0;
		},
		toneDeltaPair: (s) => {
			const toneDeltaPair = s.specVersion === specVersion ? extendedColor.toneDeltaPair : originlColor.toneDeltaPair;
			return toneDeltaPair !== void 0 ? toneDeltaPair(s) : void 0;
		}
	});
}
var DynamicColor = class DynamicColor {
	static fromPalette(args) {
		return new DynamicColor(args.name ?? "", args.palette, args.tone ?? DynamicColor.getInitialToneFromBackground(args.background), args.isBackground ?? false, args.chromaMultiplier, args.background, args.secondBackground, args.contrastCurve, args.toneDeltaPair);
	}
	static getInitialToneFromBackground(background) {
		if (background === void 0) return (s) => 50;
		return (s) => background(s) ? background(s).getTone(s) : 50;
	}
	constructor(name, palette, tone, isBackground, chromaMultiplier, background, secondBackground, contrastCurve, toneDeltaPair) {
		this.name = name;
		this.palette = palette;
		this.tone = tone;
		this.isBackground = isBackground;
		this.chromaMultiplier = chromaMultiplier;
		this.background = background;
		this.secondBackground = secondBackground;
		this.contrastCurve = contrastCurve;
		this.toneDeltaPair = toneDeltaPair;
		this.hctCache = /* @__PURE__ */ new Map();
		if (!background && secondBackground) throw new Error(`Color ${name} has secondBackgrounddefined, but background is not defined.`);
		if (!background && contrastCurve) throw new Error(`Color ${name} has contrastCurvedefined, but background is not defined.`);
		if (background && !contrastCurve) throw new Error(`Color ${name} has backgrounddefined, but contrastCurve is not defined.`);
	}
	clone() {
		return DynamicColor.fromPalette({
			name: this.name,
			palette: this.palette,
			tone: this.tone,
			isBackground: this.isBackground,
			chromaMultiplier: this.chromaMultiplier,
			background: this.background,
			secondBackground: this.secondBackground,
			contrastCurve: this.contrastCurve,
			toneDeltaPair: this.toneDeltaPair
		});
	}
	clearCache() {
		this.hctCache.clear();
	}
	getArgb(scheme) {
		return this.getHct(scheme).toInt();
	}
	getHct(scheme) {
		const cachedAnswer = this.hctCache.get(scheme);
		if (cachedAnswer != null) return cachedAnswer;
		const answer = getSpec$1(scheme.specVersion).getHct(scheme, this);
		if (this.hctCache.size > 4) this.hctCache.clear();
		this.hctCache.set(scheme, answer);
		return answer;
	}
	getTone(scheme) {
		return getSpec$1(scheme.specVersion).getTone(scheme, this);
	}
	static foregroundTone(bgTone, ratio) {
		const lighterTone = Contrast.lighterUnsafe(bgTone, ratio);
		const darkerTone = Contrast.darkerUnsafe(bgTone, ratio);
		const lighterRatio = Contrast.ratioOfTones(lighterTone, bgTone);
		const darkerRatio = Contrast.ratioOfTones(darkerTone, bgTone);
		if (DynamicColor.tonePrefersLightForeground(bgTone)) {
			const negligibleDifference = Math.abs(lighterRatio - darkerRatio) < .1 && lighterRatio < ratio && darkerRatio < ratio;
			return lighterRatio >= ratio || lighterRatio >= darkerRatio || negligibleDifference ? lighterTone : darkerTone;
		} else return darkerRatio >= ratio || darkerRatio >= lighterRatio ? darkerTone : lighterTone;
	}
	static tonePrefersLightForeground(tone) {
		return Math.round(tone) < 60;
	}
	static toneAllowsLightForeground(tone) {
		return Math.round(tone) <= 49;
	}
	static enableLightForeground(tone) {
		if (DynamicColor.tonePrefersLightForeground(tone) && !DynamicColor.toneAllowsLightForeground(tone)) return 49;
		return tone;
	}
};
var ColorCalculationDelegateImpl2021 = class {
	getHct(scheme, color) {
		const tone = color.getTone(scheme);
		return color.palette(scheme).getHct(tone);
	}
	getTone(scheme, color) {
		const decreasingContrast = scheme.contrastLevel < 0;
		const toneDeltaPair = color.toneDeltaPair ? color.toneDeltaPair(scheme) : void 0;
		if (toneDeltaPair) {
			const roleA = toneDeltaPair.roleA;
			const roleB = toneDeltaPair.roleB;
			const delta = toneDeltaPair.delta;
			const polarity = toneDeltaPair.polarity;
			const stayTogether = toneDeltaPair.stayTogether;
			const aIsNearer = polarity === "nearer" || polarity === "lighter" && !scheme.isDark || polarity === "darker" && scheme.isDark;
			const nearer = aIsNearer ? roleA : roleB;
			const farther = aIsNearer ? roleB : roleA;
			const amNearer = color.name === nearer.name;
			const expansionDir = scheme.isDark ? 1 : -1;
			let nTone = nearer.tone(scheme);
			let fTone = farther.tone(scheme);
			if (color.background && nearer.contrastCurve && farther.contrastCurve) {
				const bg = color.background(scheme);
				const nContrastCurve = nearer.contrastCurve(scheme);
				const fContrastCurve = farther.contrastCurve(scheme);
				if (bg && nContrastCurve && fContrastCurve) {
					const bgTone = bg.getTone(scheme);
					const nContrast = nContrastCurve.get(scheme.contrastLevel);
					const fContrast = fContrastCurve.get(scheme.contrastLevel);
					if (Contrast.ratioOfTones(bgTone, nTone) < nContrast) nTone = DynamicColor.foregroundTone(bgTone, nContrast);
					if (Contrast.ratioOfTones(bgTone, fTone) < fContrast) fTone = DynamicColor.foregroundTone(bgTone, fContrast);
					if (decreasingContrast) {
						nTone = DynamicColor.foregroundTone(bgTone, nContrast);
						fTone = DynamicColor.foregroundTone(bgTone, fContrast);
					}
				}
			}
			if ((fTone - nTone) * expansionDir < delta) {
				fTone = clampDouble(0, 100, nTone + delta * expansionDir);
				if ((fTone - nTone) * expansionDir >= delta) {} else nTone = clampDouble(0, 100, fTone - delta * expansionDir);
			}
			if (50 <= nTone && nTone < 60) {
				if (expansionDir > 0) {
					nTone = 60;
					fTone = Math.max(fTone, nTone + delta * expansionDir);
				} else {
					nTone = 49;
					fTone = Math.min(fTone, nTone + delta * expansionDir);
				}
			} else if (50 <= fTone && fTone < 60) {
				if (stayTogether) {
					if (expansionDir > 0) {
						nTone = 60;
						fTone = Math.max(fTone, nTone + delta * expansionDir);
					} else {
						nTone = 49;
						fTone = Math.min(fTone, nTone + delta * expansionDir);
					}
				} else if (expansionDir > 0) fTone = 60;
				else fTone = 49;
			}
			return amNearer ? nTone : fTone;
		} else {
			let answer = color.tone(scheme);
			if (color.background == void 0 || color.background(scheme) === void 0 || color.contrastCurve == void 0 || color.contrastCurve(scheme) === void 0) return answer;
			const bgTone = color.background(scheme).getTone(scheme);
			const desiredRatio = color.contrastCurve(scheme).get(scheme.contrastLevel);
			if (Contrast.ratioOfTones(bgTone, answer) >= desiredRatio) {} else answer = DynamicColor.foregroundTone(bgTone, desiredRatio);
			if (decreasingContrast) answer = DynamicColor.foregroundTone(bgTone, desiredRatio);
			if (color.isBackground && 50 <= answer && answer < 60) {
				if (Contrast.ratioOfTones(49, bgTone) >= desiredRatio) answer = 49;
				else answer = 60;
			}
			if (color.secondBackground == void 0 || color.secondBackground(scheme) === void 0) return answer;
			const [bg1, bg2] = [color.background, color.secondBackground];
			const [bgTone1, bgTone2] = [bg1(scheme).getTone(scheme), bg2(scheme).getTone(scheme)];
			const [upper, lower] = [Math.max(bgTone1, bgTone2), Math.min(bgTone1, bgTone2)];
			if (Contrast.ratioOfTones(upper, answer) >= desiredRatio && Contrast.ratioOfTones(lower, answer) >= desiredRatio) return answer;
			const lightOption = Contrast.lighter(upper, desiredRatio);
			const darkOption = Contrast.darker(lower, desiredRatio);
			const availables = [];
			if (lightOption !== -1) availables.push(lightOption);
			if (darkOption !== -1) availables.push(darkOption);
			if (DynamicColor.tonePrefersLightForeground(bgTone1) || DynamicColor.tonePrefersLightForeground(bgTone2)) return lightOption < 0 ? 100 : lightOption;
			if (availables.length === 1) return availables[0];
			return darkOption < 0 ? 0 : darkOption;
		}
	}
};
var ColorCalculationDelegateImpl2025 = class {
	getHct(scheme, color) {
		const palette = color.palette(scheme);
		const tone = color.getTone(scheme);
		const hue = palette.hue;
		const chroma = palette.chroma * (color.chromaMultiplier ? color.chromaMultiplier(scheme) : 1);
		return Hct.from(hue, chroma, tone);
	}
	getTone(scheme, color) {
		const toneDeltaPair = color.toneDeltaPair ? color.toneDeltaPair(scheme) : void 0;
		if (toneDeltaPair) {
			const roleA = toneDeltaPair.roleA;
			const roleB = toneDeltaPair.roleB;
			const polarity = toneDeltaPair.polarity;
			const constraint = toneDeltaPair.constraint;
			const absoluteDelta = polarity === "darker" || polarity === "relative_lighter" && scheme.isDark || polarity === "relative_darker" && !scheme.isDark ? -toneDeltaPair.delta : toneDeltaPair.delta;
			const amRoleA = color.name === roleA.name;
			const selfRole = amRoleA ? roleA : roleB;
			const refRole = amRoleA ? roleB : roleA;
			let selfTone = selfRole.tone(scheme);
			let refTone = refRole.getTone(scheme);
			const relativeDelta = absoluteDelta * (amRoleA ? 1 : -1);
			if (constraint === "exact") selfTone = clampDouble(0, 100, refTone + relativeDelta);
			else if (constraint === "nearer") {
				if (relativeDelta > 0) selfTone = clampDouble(0, 100, clampDouble(refTone, refTone + relativeDelta, selfTone));
				else selfTone = clampDouble(0, 100, clampDouble(refTone + relativeDelta, refTone, selfTone));
			} else if (constraint === "farther") {
				if (relativeDelta > 0) selfTone = clampDouble(refTone + relativeDelta, 100, selfTone);
				else selfTone = clampDouble(0, refTone + relativeDelta, selfTone);
			}
			if (color.background && color.contrastCurve) {
				const background = color.background(scheme);
				const contrastCurve = color.contrastCurve(scheme);
				if (background && contrastCurve) {
					const bgTone = background.getTone(scheme);
					const selfContrast = contrastCurve.get(scheme.contrastLevel);
					selfTone = Contrast.ratioOfTones(bgTone, selfTone) >= selfContrast && scheme.contrastLevel >= 0 ? selfTone : DynamicColor.foregroundTone(bgTone, selfContrast);
				}
			}
			if (color.isBackground && !color.name.endsWith("_fixed_dim")) {
				if (selfTone >= 57) selfTone = clampDouble(65, 100, selfTone);
				else selfTone = clampDouble(0, 49, selfTone);
			}
			return selfTone;
		} else {
			let answer = color.tone(scheme);
			if (color.background == void 0 || color.background(scheme) === void 0 || color.contrastCurve == void 0 || color.contrastCurve(scheme) === void 0) return answer;
			const bgTone = color.background(scheme).getTone(scheme);
			const desiredRatio = color.contrastCurve(scheme).get(scheme.contrastLevel);
			answer = Contrast.ratioOfTones(bgTone, answer) >= desiredRatio && scheme.contrastLevel >= 0 ? answer : DynamicColor.foregroundTone(bgTone, desiredRatio);
			if (color.isBackground && !color.name.endsWith("_fixed_dim")) {
				if (answer >= 57) answer = clampDouble(65, 100, answer);
				else answer = clampDouble(0, 49, answer);
			}
			if (color.secondBackground == void 0 || color.secondBackground(scheme) === void 0) return answer;
			const [bg1, bg2] = [color.background, color.secondBackground];
			const [bgTone1, bgTone2] = [bg1(scheme).getTone(scheme), bg2(scheme).getTone(scheme)];
			const [upper, lower] = [Math.max(bgTone1, bgTone2), Math.min(bgTone1, bgTone2)];
			if (Contrast.ratioOfTones(upper, answer) >= desiredRatio && Contrast.ratioOfTones(lower, answer) >= desiredRatio) return answer;
			const lightOption = Contrast.lighter(upper, desiredRatio);
			const darkOption = Contrast.darker(lower, desiredRatio);
			const availables = [];
			if (lightOption !== -1) availables.push(lightOption);
			if (darkOption !== -1) availables.push(darkOption);
			if (DynamicColor.tonePrefersLightForeground(bgTone1) || DynamicColor.tonePrefersLightForeground(bgTone2)) return lightOption < 0 ? 100 : lightOption;
			if (availables.length === 1) return availables[0];
			return darkOption < 0 ? 0 : darkOption;
		}
	}
};
var spec2021$1 = new ColorCalculationDelegateImpl2021();
var spec2025$1 = new ColorCalculationDelegateImpl2025();
function getSpec$1(specVersion) {
	return specVersion === "2025" ? spec2025$1 : spec2021$1;
}
// node_modules/@material/material-color-utilities/palettes/tonal_palette.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var TonalPalette = class TonalPalette {
	static fromInt(argb) {
		const hct = Hct.fromInt(argb);
		return TonalPalette.fromHct(hct);
	}
	static fromHct(hct) {
		return new TonalPalette(hct.hue, hct.chroma, hct);
	}
	static fromHueAndChroma(hue, chroma) {
		const keyColor = new KeyColor(hue, chroma).create();
		return new TonalPalette(hue, chroma, keyColor);
	}
	constructor(hue, chroma, keyColor) {
		this.hue = hue;
		this.chroma = chroma;
		this.keyColor = keyColor;
		this.cache = /* @__PURE__ */ new Map();
	}
	tone(tone) {
		let argb = this.cache.get(tone);
		if (argb === void 0) {
			if (tone == 99 && Hct.isYellow(this.hue)) argb = this.averageArgb(this.tone(98), this.tone(100));
			else argb = Hct.from(this.hue, this.chroma, tone).toInt();
			this.cache.set(tone, argb);
		}
		return argb;
	}
	getHct(tone) {
		return Hct.fromInt(this.tone(tone));
	}
	averageArgb(argb1, argb2) {
		const red1 = argb1 >>> 16 & 255;
		const green1 = argb1 >>> 8 & 255;
		const blue1 = argb1 & 255;
		const red2 = argb2 >>> 16 & 255;
		const green2 = argb2 >>> 8 & 255;
		const blue2 = argb2 & 255;
		const red = Math.round((red1 + red2) / 2);
		const green = Math.round((green1 + green2) / 2);
		const blue = Math.round((blue1 + blue2) / 2);
		return (255 << 24 | (red & 255) << 16 | (green & 255) << 8 | blue & 255) >>> 0;
	}
};
var KeyColor = class {
	constructor(hue, requestedChroma) {
		this.hue = hue;
		this.requestedChroma = requestedChroma;
		this.chromaCache = /* @__PURE__ */ new Map();
		this.maxChromaValue = 200;
	}
	create() {
		const pivotTone = 50;
		const toneStepSize = 1;
		const epsilon = .01;
		let lowerTone = 0;
		let upperTone = 100;
		while (lowerTone < upperTone) {
			const midTone = Math.floor((lowerTone + upperTone) / 2);
			const isAscending = this.maxChroma(midTone) < this.maxChroma(midTone + toneStepSize);
			if (this.maxChroma(midTone) >= this.requestedChroma - epsilon) {
				if (Math.abs(lowerTone - pivotTone) < Math.abs(upperTone - pivotTone)) upperTone = midTone;
				else {
					if (lowerTone === midTone) return Hct.from(this.hue, this.requestedChroma, lowerTone);
					lowerTone = midTone;
				}
			} else if (isAscending) lowerTone = midTone + toneStepSize;
			else upperTone = midTone;
		}
		return Hct.from(this.hue, this.requestedChroma, lowerTone);
	}
	maxChroma(tone) {
		if (this.chromaCache.has(tone)) return this.chromaCache.get(tone);
		const chroma = Hct.from(this.hue, this.maxChromaValue, tone).chroma;
		this.chromaCache.set(tone, chroma);
		return chroma;
	}
};
// node_modules/@material/material-color-utilities/temperature/temperature_cache.js
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var TemperatureCache = class TemperatureCache {
	constructor(input) {
		this.input = input;
		this.hctsByTempCache = [];
		this.hctsByHueCache = [];
		this.tempsByHctCache = /* @__PURE__ */ new Map();
		this.inputRelativeTemperatureCache = -1;
		this.complementCache = null;
	}
	get hctsByTemp() {
		if (this.hctsByTempCache.length > 0) return this.hctsByTempCache;
		const hcts = this.hctsByHue.concat([this.input]);
		const temperaturesByHct = this.tempsByHct;
		hcts.sort((a, b) => temperaturesByHct.get(a) - temperaturesByHct.get(b));
		this.hctsByTempCache = hcts;
		return hcts;
	}
	get warmest() {
		return this.hctsByTemp[this.hctsByTemp.length - 1];
	}
	get coldest() {
		return this.hctsByTemp[0];
	}
	analogous(count = 5, divisions = 12) {
		const startHue = Math.round(this.input.hue);
		const startHct = this.hctsByHue[startHue];
		let lastTemp = this.relativeTemperature(startHct);
		const allColors = [startHct];
		let absoluteTotalTempDelta = 0;
		for (let i = 0; i < 360; i++) {
			const hue = sanitizeDegreesInt(startHue + i);
			const hct = this.hctsByHue[hue];
			const temp = this.relativeTemperature(hct);
			const tempDelta = Math.abs(temp - lastTemp);
			lastTemp = temp;
			absoluteTotalTempDelta += tempDelta;
		}
		let hueAddend = 1;
		const tempStep = absoluteTotalTempDelta / divisions;
		let totalTempDelta = 0;
		lastTemp = this.relativeTemperature(startHct);
		while (allColors.length < divisions) {
			const hue = sanitizeDegreesInt(startHue + hueAddend);
			const hct = this.hctsByHue[hue];
			const temp = this.relativeTemperature(hct);
			const tempDelta = Math.abs(temp - lastTemp);
			totalTempDelta += tempDelta;
			const desiredTotalTempDeltaForIndex = allColors.length * tempStep;
			let indexSatisfied = totalTempDelta >= desiredTotalTempDeltaForIndex;
			let indexAddend = 1;
			while (indexSatisfied && allColors.length < divisions) {
				allColors.push(hct);
				const desiredTotalTempDeltaForIndex = (allColors.length + indexAddend) * tempStep;
				indexSatisfied = totalTempDelta >= desiredTotalTempDeltaForIndex;
				indexAddend++;
			}
			lastTemp = temp;
			hueAddend++;
			if (hueAddend > 360) {
				while (allColors.length < divisions) allColors.push(hct);
				break;
			}
		}
		const answers = [this.input];
		const increaseHueCount = Math.floor((count - 1) / 2);
		for (let i = 1; i < increaseHueCount + 1; i++) {
			let index = 0 - i;
			while (index < 0) index = allColors.length + index;
			if (index >= allColors.length) index = index % allColors.length;
			answers.splice(0, 0, allColors[index]);
		}
		const decreaseHueCount = count - increaseHueCount - 1;
		for (let i = 1; i < decreaseHueCount + 1; i++) {
			let index = i;
			while (index < 0) index = allColors.length + index;
			if (index >= allColors.length) index = index % allColors.length;
			answers.push(allColors[index]);
		}
		return answers;
	}
	get complement() {
		if (this.complementCache != null) return this.complementCache;
		const coldestHue = this.coldest.hue;
		const coldestTemp = this.tempsByHct.get(this.coldest);
		const warmestHue = this.warmest.hue;
		const range = this.tempsByHct.get(this.warmest) - coldestTemp;
		const startHueIsColdestToWarmest = TemperatureCache.isBetween(this.input.hue, coldestHue, warmestHue);
		const startHue = startHueIsColdestToWarmest ? warmestHue : coldestHue;
		const endHue = startHueIsColdestToWarmest ? coldestHue : warmestHue;
		const directionOfRotation = 1;
		let smallestError = 1e3;
		let answer = this.hctsByHue[Math.round(this.input.hue)];
		const complementRelativeTemp = 1 - this.inputRelativeTemperature;
		for (let hueAddend = 0; hueAddend <= 360; hueAddend += 1) {
			const hue = sanitizeDegreesDouble(startHue + directionOfRotation * hueAddend);
			if (!TemperatureCache.isBetween(hue, startHue, endHue)) continue;
			const possibleAnswer = this.hctsByHue[Math.round(hue)];
			const relativeTemp = (this.tempsByHct.get(possibleAnswer) - coldestTemp) / range;
			const error = Math.abs(complementRelativeTemp - relativeTemp);
			if (error < smallestError) {
				smallestError = error;
				answer = possibleAnswer;
			}
		}
		this.complementCache = answer;
		return this.complementCache;
	}
	relativeTemperature(hct) {
		const range = this.tempsByHct.get(this.warmest) - this.tempsByHct.get(this.coldest);
		const differenceFromColdest = this.tempsByHct.get(hct) - this.tempsByHct.get(this.coldest);
		if (range === 0) return .5;
		return differenceFromColdest / range;
	}
	get inputRelativeTemperature() {
		if (this.inputRelativeTemperatureCache >= 0) return this.inputRelativeTemperatureCache;
		this.inputRelativeTemperatureCache = this.relativeTemperature(this.input);
		return this.inputRelativeTemperatureCache;
	}
	get tempsByHct() {
		if (this.tempsByHctCache.size > 0) return this.tempsByHctCache;
		const allHcts = this.hctsByHue.concat([this.input]);
		const temperaturesByHct = /* @__PURE__ */ new Map();
		for (const e of allHcts) temperaturesByHct.set(e, TemperatureCache.rawTemperature(e));
		this.tempsByHctCache = temperaturesByHct;
		return temperaturesByHct;
	}
	get hctsByHue() {
		if (this.hctsByHueCache.length > 0) return this.hctsByHueCache;
		const hcts = [];
		for (let hue = 0; hue <= 360; hue += 1) {
			const colorAtHue = Hct.from(hue, this.input.chroma, this.input.tone);
			hcts.push(colorAtHue);
		}
		this.hctsByHueCache = hcts;
		return this.hctsByHueCache;
	}
	static isBetween(angle, a, b) {
		if (a < b) return a <= angle && angle <= b;
		return a <= angle || angle <= b;
	}
	static rawTemperature(color) {
		const lab = labFromArgb(color.toInt());
		const hue = sanitizeDegreesDouble(Math.atan2(lab[2], lab[1]) * 180 / Math.PI);
		const chroma = Math.sqrt(lab[1] * lab[1] + lab[2] * lab[2]);
		return -.5 + .02 * Math.pow(chroma, 1.07) * Math.cos(sanitizeDegreesDouble(hue - 50) * Math.PI / 180);
	}
};
// node_modules/@material/material-color-utilities/dynamiccolor/contrast_curve.js
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var ContrastCurve = class {
	constructor(low, normal, medium, high) {
		this.low = low;
		this.normal = normal;
		this.medium = medium;
		this.high = high;
	}
	get(contrastLevel) {
		if (contrastLevel <= -1) return this.low;
		else if (contrastLevel < 0) return lerp(this.low, this.normal, (contrastLevel - -1) / 1);
		else if (contrastLevel < .5) return lerp(this.normal, this.medium, (contrastLevel - 0) / .5);
		else if (contrastLevel < 1) return lerp(this.medium, this.high, (contrastLevel - .5) / .5);
		else return this.high;
	}
};
// node_modules/@material/material-color-utilities/dynamiccolor/tone_delta_pair.js
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var ToneDeltaPair = class {
	constructor(roleA, roleB, delta, polarity, stayTogether, constraint) {
		this.roleA = roleA;
		this.roleB = roleB;
		this.delta = delta;
		this.polarity = polarity;
		this.stayTogether = stayTogether;
		this.constraint = constraint;
		this.constraint = constraint ?? "exact";
	}
};
// node_modules/@material/material-color-utilities/dynamiccolor/variant.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var Variant;
(function(Variant) {
	Variant[Variant["MONOCHROME"] = 0] = "MONOCHROME";
	Variant[Variant["NEUTRAL"] = 1] = "NEUTRAL";
	Variant[Variant["TONAL_SPOT"] = 2] = "TONAL_SPOT";
	Variant[Variant["VIBRANT"] = 3] = "VIBRANT";
	Variant[Variant["EXPRESSIVE"] = 4] = "EXPRESSIVE";
	Variant[Variant["FIDELITY"] = 5] = "FIDELITY";
	Variant[Variant["CONTENT"] = 6] = "CONTENT";
	Variant[Variant["RAINBOW"] = 7] = "RAINBOW";
	Variant[Variant["FRUIT_SALAD"] = 8] = "FRUIT_SALAD";
})(Variant || (Variant = {}));
// node_modules/@material/material-color-utilities/dynamiccolor/color_spec_2021.js
/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function isFidelity(scheme) {
	return scheme.variant === Variant.FIDELITY || scheme.variant === Variant.CONTENT;
}
function isMonochrome(scheme) {
	return scheme.variant === Variant.MONOCHROME;
}
function findDesiredChromaByTone(hue, chroma, tone, byDecreasingTone) {
	let answer = tone;
	let closestToChroma = Hct.from(hue, chroma, tone);
	if (closestToChroma.chroma < chroma) {
		let chromaPeak = closestToChroma.chroma;
		while (closestToChroma.chroma < chroma) {
			answer += byDecreasingTone ? -1 : 1;
			const potentialSolution = Hct.from(hue, chroma, answer);
			if (chromaPeak > potentialSolution.chroma) break;
			if (Math.abs(potentialSolution.chroma - chroma) < .4) break;
			if (Math.abs(potentialSolution.chroma - chroma) < Math.abs(closestToChroma.chroma - chroma)) closestToChroma = potentialSolution;
			chromaPeak = Math.max(chromaPeak, potentialSolution.chroma);
		}
	}
	return answer;
}
var ColorSpecDelegateImpl2021 = class {
	primaryPaletteKeyColor() {
		return DynamicColor.fromPalette({
			name: "primary_palette_key_color",
			palette: (s) => s.primaryPalette,
			tone: (s) => s.primaryPalette.keyColor.tone
		});
	}
	secondaryPaletteKeyColor() {
		return DynamicColor.fromPalette({
			name: "secondary_palette_key_color",
			palette: (s) => s.secondaryPalette,
			tone: (s) => s.secondaryPalette.keyColor.tone
		});
	}
	tertiaryPaletteKeyColor() {
		return DynamicColor.fromPalette({
			name: "tertiary_palette_key_color",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => s.tertiaryPalette.keyColor.tone
		});
	}
	neutralPaletteKeyColor() {
		return DynamicColor.fromPalette({
			name: "neutral_palette_key_color",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.neutralPalette.keyColor.tone
		});
	}
	neutralVariantPaletteKeyColor() {
		return DynamicColor.fromPalette({
			name: "neutral_variant_palette_key_color",
			palette: (s) => s.neutralVariantPalette,
			tone: (s) => s.neutralVariantPalette.keyColor.tone
		});
	}
	errorPaletteKeyColor() {
		return DynamicColor.fromPalette({
			name: "error_palette_key_color",
			palette: (s) => s.errorPalette,
			tone: (s) => s.errorPalette.keyColor.tone
		});
	}
	background() {
		return DynamicColor.fromPalette({
			name: "background",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 6 : 98,
			isBackground: true
		});
	}
	onBackground() {
		return DynamicColor.fromPalette({
			name: "on_background",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 90 : 10,
			background: (s) => this.background(),
			contrastCurve: (s) => new ContrastCurve(3, 3, 4.5, 7)
		});
	}
	surface() {
		return DynamicColor.fromPalette({
			name: "surface",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 6 : 98,
			isBackground: true
		});
	}
	surfaceDim() {
		return DynamicColor.fromPalette({
			name: "surface_dim",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 6 : new ContrastCurve(87, 87, 80, 75).get(s.contrastLevel),
			isBackground: true
		});
	}
	surfaceBright() {
		return DynamicColor.fromPalette({
			name: "surface_bright",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? new ContrastCurve(24, 24, 29, 34).get(s.contrastLevel) : 98,
			isBackground: true
		});
	}
	surfaceContainerLowest() {
		return DynamicColor.fromPalette({
			name: "surface_container_lowest",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? new ContrastCurve(4, 4, 2, 0).get(s.contrastLevel) : 100,
			isBackground: true
		});
	}
	surfaceContainerLow() {
		return DynamicColor.fromPalette({
			name: "surface_container_low",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? new ContrastCurve(10, 10, 11, 12).get(s.contrastLevel) : new ContrastCurve(96, 96, 96, 95).get(s.contrastLevel),
			isBackground: true
		});
	}
	surfaceContainer() {
		return DynamicColor.fromPalette({
			name: "surface_container",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? new ContrastCurve(12, 12, 16, 20).get(s.contrastLevel) : new ContrastCurve(94, 94, 92, 90).get(s.contrastLevel),
			isBackground: true
		});
	}
	surfaceContainerHigh() {
		return DynamicColor.fromPalette({
			name: "surface_container_high",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? new ContrastCurve(17, 17, 21, 25).get(s.contrastLevel) : new ContrastCurve(92, 92, 88, 85).get(s.contrastLevel),
			isBackground: true
		});
	}
	surfaceContainerHighest() {
		return DynamicColor.fromPalette({
			name: "surface_container_highest",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? new ContrastCurve(22, 22, 26, 30).get(s.contrastLevel) : new ContrastCurve(90, 90, 84, 80).get(s.contrastLevel),
			isBackground: true
		});
	}
	onSurface() {
		return DynamicColor.fromPalette({
			name: "on_surface",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 90 : 10,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	surfaceVariant() {
		return DynamicColor.fromPalette({
			name: "surface_variant",
			palette: (s) => s.neutralVariantPalette,
			tone: (s) => s.isDark ? 30 : 90,
			isBackground: true
		});
	}
	onSurfaceVariant() {
		return DynamicColor.fromPalette({
			name: "on_surface_variant",
			palette: (s) => s.neutralVariantPalette,
			tone: (s) => s.isDark ? 80 : 30,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	inverseSurface() {
		return DynamicColor.fromPalette({
			name: "inverse_surface",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 90 : 20,
			isBackground: true
		});
	}
	inverseOnSurface() {
		return DynamicColor.fromPalette({
			name: "inverse_on_surface",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 20 : 95,
			background: (s) => this.inverseSurface(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	outline() {
		return DynamicColor.fromPalette({
			name: "outline",
			palette: (s) => s.neutralVariantPalette,
			tone: (s) => s.isDark ? 60 : 50,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1.5, 3, 4.5, 7)
		});
	}
	outlineVariant() {
		return DynamicColor.fromPalette({
			name: "outline_variant",
			palette: (s) => s.neutralVariantPalette,
			tone: (s) => s.isDark ? 30 : 80,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5)
		});
	}
	shadow() {
		return DynamicColor.fromPalette({
			name: "shadow",
			palette: (s) => s.neutralPalette,
			tone: (s) => 0
		});
	}
	scrim() {
		return DynamicColor.fromPalette({
			name: "scrim",
			palette: (s) => s.neutralPalette,
			tone: (s) => 0
		});
	}
	surfaceTint() {
		return DynamicColor.fromPalette({
			name: "surface_tint",
			palette: (s) => s.primaryPalette,
			tone: (s) => s.isDark ? 80 : 40,
			isBackground: true
		});
	}
	primary() {
		return DynamicColor.fromPalette({
			name: "primary",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 100 : 0;
				return s.isDark ? 80 : 40;
			},
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 7),
			toneDeltaPair: (s) => new ToneDeltaPair(this.primaryContainer(), this.primary(), 10, "nearer", false)
		});
	}
	primaryDim() {}
	onPrimary() {
		return DynamicColor.fromPalette({
			name: "on_primary",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 10 : 90;
				return s.isDark ? 20 : 100;
			},
			background: (s) => this.primary(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	primaryContainer() {
		return DynamicColor.fromPalette({
			name: "primary_container",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				if (isFidelity(s)) return s.sourceColorHct.tone;
				if (isMonochrome(s)) return s.isDark ? 85 : 25;
				return s.isDark ? 30 : 90;
			},
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.primaryContainer(), this.primary(), 10, "nearer", false)
		});
	}
	onPrimaryContainer() {
		return DynamicColor.fromPalette({
			name: "on_primary_container",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				if (isFidelity(s)) return DynamicColor.foregroundTone(this.primaryContainer().tone(s), 4.5);
				if (isMonochrome(s)) return s.isDark ? 0 : 100;
				return s.isDark ? 90 : 30;
			},
			background: (s) => this.primaryContainer(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	inversePrimary() {
		return DynamicColor.fromPalette({
			name: "inverse_primary",
			palette: (s) => s.primaryPalette,
			tone: (s) => s.isDark ? 40 : 80,
			background: (s) => this.inverseSurface(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 7)
		});
	}
	secondary() {
		return DynamicColor.fromPalette({
			name: "secondary",
			palette: (s) => s.secondaryPalette,
			tone: (s) => s.isDark ? 80 : 40,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 7),
			toneDeltaPair: (s) => new ToneDeltaPair(this.secondaryContainer(), this.secondary(), 10, "nearer", false)
		});
	}
	secondaryDim() {}
	onSecondary() {
		return DynamicColor.fromPalette({
			name: "on_secondary",
			palette: (s) => s.secondaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 10 : 100;
				else return s.isDark ? 20 : 100;
			},
			background: (s) => this.secondary(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	secondaryContainer() {
		return DynamicColor.fromPalette({
			name: "secondary_container",
			palette: (s) => s.secondaryPalette,
			tone: (s) => {
				const initialTone = s.isDark ? 30 : 90;
				if (isMonochrome(s)) return s.isDark ? 30 : 85;
				if (!isFidelity(s)) return initialTone;
				return findDesiredChromaByTone(s.secondaryPalette.hue, s.secondaryPalette.chroma, initialTone, s.isDark ? false : true);
			},
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.secondaryContainer(), this.secondary(), 10, "nearer", false)
		});
	}
	onSecondaryContainer() {
		return DynamicColor.fromPalette({
			name: "on_secondary_container",
			palette: (s) => s.secondaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 90 : 10;
				if (!isFidelity(s)) return s.isDark ? 90 : 30;
				return DynamicColor.foregroundTone(this.secondaryContainer().tone(s), 4.5);
			},
			background: (s) => this.secondaryContainer(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	tertiary() {
		return DynamicColor.fromPalette({
			name: "tertiary",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 90 : 25;
				return s.isDark ? 80 : 40;
			},
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 7),
			toneDeltaPair: (s) => new ToneDeltaPair(this.tertiaryContainer(), this.tertiary(), 10, "nearer", false)
		});
	}
	tertiaryDim() {}
	onTertiary() {
		return DynamicColor.fromPalette({
			name: "on_tertiary",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 10 : 90;
				return s.isDark ? 20 : 100;
			},
			background: (s) => this.tertiary(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	tertiaryContainer() {
		return DynamicColor.fromPalette({
			name: "tertiary_container",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 60 : 49;
				if (!isFidelity(s)) return s.isDark ? 30 : 90;
				const proposedHct = s.tertiaryPalette.getHct(s.sourceColorHct.tone);
				return DislikeAnalyzer.fixIfDisliked(proposedHct).tone;
			},
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.tertiaryContainer(), this.tertiary(), 10, "nearer", false)
		});
	}
	onTertiaryContainer() {
		return DynamicColor.fromPalette({
			name: "on_tertiary_container",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 0 : 100;
				if (!isFidelity(s)) return s.isDark ? 90 : 30;
				return DynamicColor.foregroundTone(this.tertiaryContainer().tone(s), 4.5);
			},
			background: (s) => this.tertiaryContainer(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	error() {
		return DynamicColor.fromPalette({
			name: "error",
			palette: (s) => s.errorPalette,
			tone: (s) => s.isDark ? 80 : 40,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 7),
			toneDeltaPair: (s) => new ToneDeltaPair(this.errorContainer(), this.error(), 10, "nearer", false)
		});
	}
	errorDim() {}
	onError() {
		return DynamicColor.fromPalette({
			name: "on_error",
			palette: (s) => s.errorPalette,
			tone: (s) => s.isDark ? 20 : 100,
			background: (s) => this.error(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	errorContainer() {
		return DynamicColor.fromPalette({
			name: "error_container",
			palette: (s) => s.errorPalette,
			tone: (s) => s.isDark ? 30 : 90,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.errorContainer(), this.error(), 10, "nearer", false)
		});
	}
	onErrorContainer() {
		return DynamicColor.fromPalette({
			name: "on_error_container",
			palette: (s) => s.errorPalette,
			tone: (s) => {
				if (isMonochrome(s)) return s.isDark ? 90 : 10;
				return s.isDark ? 90 : 30;
			},
			background: (s) => this.errorContainer(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	primaryFixed() {
		return DynamicColor.fromPalette({
			name: "primary_fixed",
			palette: (s) => s.primaryPalette,
			tone: (s) => isMonochrome(s) ? 40 : 90,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.primaryFixed(), this.primaryFixedDim(), 10, "lighter", true)
		});
	}
	primaryFixedDim() {
		return DynamicColor.fromPalette({
			name: "primary_fixed_dim",
			palette: (s) => s.primaryPalette,
			tone: (s) => isMonochrome(s) ? 30 : 80,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.primaryFixed(), this.primaryFixedDim(), 10, "lighter", true)
		});
	}
	onPrimaryFixed() {
		return DynamicColor.fromPalette({
			name: "on_primary_fixed",
			palette: (s) => s.primaryPalette,
			tone: (s) => isMonochrome(s) ? 100 : 10,
			background: (s) => this.primaryFixedDim(),
			secondBackground: (s) => this.primaryFixed(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	onPrimaryFixedVariant() {
		return DynamicColor.fromPalette({
			name: "on_primary_fixed_variant",
			palette: (s) => s.primaryPalette,
			tone: (s) => isMonochrome(s) ? 90 : 30,
			background: (s) => this.primaryFixedDim(),
			secondBackground: (s) => this.primaryFixed(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	secondaryFixed() {
		return DynamicColor.fromPalette({
			name: "secondary_fixed",
			palette: (s) => s.secondaryPalette,
			tone: (s) => isMonochrome(s) ? 80 : 90,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.secondaryFixed(), this.secondaryFixedDim(), 10, "lighter", true)
		});
	}
	secondaryFixedDim() {
		return DynamicColor.fromPalette({
			name: "secondary_fixed_dim",
			palette: (s) => s.secondaryPalette,
			tone: (s) => isMonochrome(s) ? 70 : 80,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.secondaryFixed(), this.secondaryFixedDim(), 10, "lighter", true)
		});
	}
	onSecondaryFixed() {
		return DynamicColor.fromPalette({
			name: "on_secondary_fixed",
			palette: (s) => s.secondaryPalette,
			tone: (s) => 10,
			background: (s) => this.secondaryFixedDim(),
			secondBackground: (s) => this.secondaryFixed(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	onSecondaryFixedVariant() {
		return DynamicColor.fromPalette({
			name: "on_secondary_fixed_variant",
			palette: (s) => s.secondaryPalette,
			tone: (s) => isMonochrome(s) ? 25 : 30,
			background: (s) => this.secondaryFixedDim(),
			secondBackground: (s) => this.secondaryFixed(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	tertiaryFixed() {
		return DynamicColor.fromPalette({
			name: "tertiary_fixed",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => isMonochrome(s) ? 40 : 90,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.tertiaryFixed(), this.tertiaryFixedDim(), 10, "lighter", true)
		});
	}
	tertiaryFixedDim() {
		return DynamicColor.fromPalette({
			name: "tertiary_fixed_dim",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => isMonochrome(s) ? 30 : 80,
			isBackground: true,
			background: (s) => this.highestSurface(s),
			contrastCurve: (s) => new ContrastCurve(1, 1, 3, 4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.tertiaryFixed(), this.tertiaryFixedDim(), 10, "lighter", true)
		});
	}
	onTertiaryFixed() {
		return DynamicColor.fromPalette({
			name: "on_tertiary_fixed",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => isMonochrome(s) ? 100 : 10,
			background: (s) => this.tertiaryFixedDim(),
			secondBackground: (s) => this.tertiaryFixed(),
			contrastCurve: (s) => new ContrastCurve(4.5, 7, 11, 21)
		});
	}
	onTertiaryFixedVariant() {
		return DynamicColor.fromPalette({
			name: "on_tertiary_fixed_variant",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => isMonochrome(s) ? 90 : 30,
			background: (s) => this.tertiaryFixedDim(),
			secondBackground: (s) => this.tertiaryFixed(),
			contrastCurve: (s) => new ContrastCurve(3, 4.5, 7, 11)
		});
	}
	highestSurface(s) {
		return s.isDark ? this.surfaceBright() : this.surfaceDim();
	}
};
// node_modules/@material/material-color-utilities/dynamiccolor/color_spec_2025.js
/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function tMaxC(palette, lowerBound = 0, upperBound = 100, chromaMultiplier = 1) {
	return clampDouble(lowerBound, upperBound, findBestToneForChroma(palette.hue, palette.chroma * chromaMultiplier, 100, true));
}
function tMinC(palette, lowerBound = 0, upperBound = 100) {
	return clampDouble(lowerBound, upperBound, findBestToneForChroma(palette.hue, palette.chroma, 0, false));
}
function findBestToneForChroma(hue, chroma, tone, byDecreasingTone) {
	let answer = tone;
	let bestCandidate = Hct.from(hue, chroma, answer);
	while (bestCandidate.chroma < chroma) {
		if (tone < 0 || tone > 100) break;
		tone += byDecreasingTone ? -1 : 1;
		const newCandidate = Hct.from(hue, chroma, tone);
		if (bestCandidate.chroma < newCandidate.chroma) {
			bestCandidate = newCandidate;
			answer = tone;
		}
	}
	return answer;
}
function getCurve(defaultContrast) {
	if (defaultContrast === 1.5) return new ContrastCurve(1.5, 1.5, 3, 5.5);
	else if (defaultContrast === 3) return new ContrastCurve(3, 3, 4.5, 7);
	else if (defaultContrast === 4.5) return new ContrastCurve(4.5, 4.5, 7, 11);
	else if (defaultContrast === 6) return new ContrastCurve(6, 6, 7, 11);
	else if (defaultContrast === 7) return new ContrastCurve(7, 7, 11, 21);
	else if (defaultContrast === 9) return new ContrastCurve(9, 9, 11, 21);
	else if (defaultContrast === 11) return new ContrastCurve(11, 11, 21, 21);
	else if (defaultContrast === 21) return new ContrastCurve(21, 21, 21, 21);
	else return new ContrastCurve(defaultContrast, defaultContrast, 7, 21);
}
var ColorSpecDelegateImpl2025 = class extends ColorSpecDelegateImpl2021 {
	surface() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				super.surface().tone(s);
				if (s.platform === "phone") {
					if (s.isDark) return 4;
					else if (Hct.isYellow(s.neutralPalette.hue)) return 99;
					else if (s.variant === Variant.VIBRANT) return 97;
					else return 98;
				} else return 0;
			},
			isBackground: true
		});
		return extendSpecVersion(super.surface(), "2025", color2025);
	}
	surfaceDim() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface_dim",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				if (s.isDark) return 4;
				else if (Hct.isYellow(s.neutralPalette.hue)) return 90;
				else if (s.variant === Variant.VIBRANT) return 85;
				else return 87;
			},
			isBackground: true,
			chromaMultiplier: (s) => {
				if (!s.isDark) {
					if (s.variant === Variant.NEUTRAL) return 2.5;
					else if (s.variant === Variant.TONAL_SPOT) return 1.7;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? 2.7 : 1.75;
					else if (s.variant === Variant.VIBRANT) return 1.36;
				}
				return 1;
			}
		});
		return extendSpecVersion(super.surfaceDim(), "2025", color2025);
	}
	surfaceBright() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface_bright",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				if (s.isDark) return 18;
				else if (Hct.isYellow(s.neutralPalette.hue)) return 99;
				else if (s.variant === Variant.VIBRANT) return 97;
				else return 98;
			},
			isBackground: true,
			chromaMultiplier: (s) => {
				if (s.isDark) {
					if (s.variant === Variant.NEUTRAL) return 2.5;
					else if (s.variant === Variant.TONAL_SPOT) return 1.7;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? 2.7 : 1.75;
					else if (s.variant === Variant.VIBRANT) return 1.36;
				}
				return 1;
			}
		});
		return extendSpecVersion(super.surfaceBright(), "2025", color2025);
	}
	surfaceContainerLowest() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface_container_lowest",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 0 : 100,
			isBackground: true
		});
		return extendSpecVersion(super.surfaceContainerLowest(), "2025", color2025);
	}
	surfaceContainerLow() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface_container_low",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				if (s.platform === "phone") {
					if (s.isDark) return 6;
					else if (Hct.isYellow(s.neutralPalette.hue)) return 98;
					else if (s.variant === Variant.VIBRANT) return 95;
					else return 96;
				} else return 15;
			},
			isBackground: true,
			chromaMultiplier: (s) => {
				if (s.platform === "phone") {
					if (s.variant === Variant.NEUTRAL) return 1.3;
					else if (s.variant === Variant.TONAL_SPOT) return 1.25;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? 1.3 : 1.15;
					else if (s.variant === Variant.VIBRANT) return 1.08;
				}
				return 1;
			}
		});
		return extendSpecVersion(super.surfaceContainerLow(), "2025", color2025);
	}
	surfaceContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface_container",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				if (s.platform === "phone") {
					if (s.isDark) return 9;
					else if (Hct.isYellow(s.neutralPalette.hue)) return 96;
					else if (s.variant === Variant.VIBRANT) return 92;
					else return 94;
				} else return 20;
			},
			isBackground: true,
			chromaMultiplier: (s) => {
				if (s.platform === "phone") {
					if (s.variant === Variant.NEUTRAL) return 1.6;
					else if (s.variant === Variant.TONAL_SPOT) return 1.4;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? 1.6 : 1.3;
					else if (s.variant === Variant.VIBRANT) return 1.15;
				}
				return 1;
			}
		});
		return extendSpecVersion(super.surfaceContainer(), "2025", color2025);
	}
	surfaceContainerHigh() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface_container_high",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				if (s.platform === "phone") {
					if (s.isDark) return 12;
					else if (Hct.isYellow(s.neutralPalette.hue)) return 94;
					else if (s.variant === Variant.VIBRANT) return 90;
					else return 92;
				} else return 25;
			},
			isBackground: true,
			chromaMultiplier: (s) => {
				if (s.platform === "phone") {
					if (s.variant === Variant.NEUTRAL) return 1.9;
					else if (s.variant === Variant.TONAL_SPOT) return 1.5;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? 1.95 : 1.45;
					else if (s.variant === Variant.VIBRANT) return 1.22;
				}
				return 1;
			}
		});
		return extendSpecVersion(super.surfaceContainerHigh(), "2025", color2025);
	}
	surfaceContainerHighest() {
		const color2025 = DynamicColor.fromPalette({
			name: "surface_container_highest",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				if (s.isDark) return 15;
				else if (Hct.isYellow(s.neutralPalette.hue)) return 92;
				else if (s.variant === Variant.VIBRANT) return 88;
				else return 90;
			},
			isBackground: true,
			chromaMultiplier: (s) => {
				if (s.variant === Variant.NEUTRAL) return 2.2;
				else if (s.variant === Variant.TONAL_SPOT) return 1.7;
				else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? 2.3 : 1.6;
				else if (s.variant === Variant.VIBRANT) return 1.29;
				else return 1;
			}
		});
		return extendSpecVersion(super.surfaceContainerHighest(), "2025", color2025);
	}
	onSurface() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_surface",
			palette: (s) => s.neutralPalette,
			tone: (s) => {
				if (s.variant === Variant.VIBRANT) return tMaxC(s.neutralPalette, 0, 100, 1.1);
				else return DynamicColor.getInitialToneFromBackground((s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh())(s);
			},
			chromaMultiplier: (s) => {
				if (s.platform === "phone") {
					if (s.variant === Variant.NEUTRAL) return 2.2;
					else if (s.variant === Variant.TONAL_SPOT) return 1.7;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? s.isDark ? 3 : 2.3 : 1.6;
				}
				return 1;
			},
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.isDark && s.platform === "phone" ? getCurve(11) : getCurve(9)
		});
		return extendSpecVersion(super.onSurface(), "2025", color2025);
	}
	onSurfaceVariant() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_surface_variant",
			palette: (s) => s.neutralPalette,
			chromaMultiplier: (s) => {
				if (s.platform === "phone") {
					if (s.variant === Variant.NEUTRAL) return 2.2;
					else if (s.variant === Variant.TONAL_SPOT) return 1.7;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? s.isDark ? 3 : 2.3 : 1.6;
				}
				return 1;
			},
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.platform === "phone" ? s.isDark ? getCurve(6) : getCurve(4.5) : getCurve(7)
		});
		return extendSpecVersion(super.onSurfaceVariant(), "2025", color2025);
	}
	outline() {
		const color2025 = DynamicColor.fromPalette({
			name: "outline",
			palette: (s) => s.neutralPalette,
			chromaMultiplier: (s) => {
				if (s.platform === "phone") {
					if (s.variant === Variant.NEUTRAL) return 2.2;
					else if (s.variant === Variant.TONAL_SPOT) return 1.7;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? s.isDark ? 3 : 2.3 : 1.6;
				}
				return 1;
			},
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(3) : getCurve(4.5)
		});
		return extendSpecVersion(super.outline(), "2025", color2025);
	}
	outlineVariant() {
		const color2025 = DynamicColor.fromPalette({
			name: "outline_variant",
			palette: (s) => s.neutralPalette,
			chromaMultiplier: (s) => {
				if (s.platform === "phone") {
					if (s.variant === Variant.NEUTRAL) return 2.2;
					else if (s.variant === Variant.TONAL_SPOT) return 1.7;
					else if (s.variant === Variant.EXPRESSIVE) return Hct.isYellow(s.neutralPalette.hue) ? s.isDark ? 3 : 2.3 : 1.6;
				}
				return 1;
			},
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(1.5) : getCurve(3)
		});
		return extendSpecVersion(super.outlineVariant(), "2025", color2025);
	}
	inverseSurface() {
		const color2025 = DynamicColor.fromPalette({
			name: "inverse_surface",
			palette: (s) => s.neutralPalette,
			tone: (s) => s.isDark ? 98 : 4,
			isBackground: true
		});
		return extendSpecVersion(super.inverseSurface(), "2025", color2025);
	}
	inverseOnSurface() {
		const color2025 = DynamicColor.fromPalette({
			name: "inverse_on_surface",
			palette: (s) => s.neutralPalette,
			background: (s) => this.inverseSurface(),
			contrastCurve: (s) => getCurve(7)
		});
		return extendSpecVersion(super.inverseOnSurface(), "2025", color2025);
	}
	primary() {
		const color2025 = DynamicColor.fromPalette({
			name: "primary",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				if (s.variant === Variant.NEUTRAL) {
					if (s.platform === "phone") return s.isDark ? 80 : 40;
					else return 90;
				} else if (s.variant === Variant.TONAL_SPOT) {
					if (s.platform === "phone") {
						if (s.isDark) return 80;
						else return tMaxC(s.primaryPalette);
					} else return tMaxC(s.primaryPalette, 0, 90);
				} else if (s.variant === Variant.EXPRESSIVE) {
					if (s.platform === "phone") return tMaxC(s.primaryPalette, 0, Hct.isYellow(s.primaryPalette.hue) ? 25 : Hct.isCyan(s.primaryPalette.hue) ? 88 : 98);
					else return tMaxC(s.primaryPalette);
				} else if (s.platform === "phone") return tMaxC(s.primaryPalette, 0, Hct.isCyan(s.primaryPalette.hue) ? 88 : 98);
				else return tMaxC(s.primaryPalette);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(4.5) : getCurve(7),
			toneDeltaPair: (s) => s.platform === "phone" ? new ToneDeltaPair(this.primaryContainer(), this.primary(), 5, "relative_lighter", true, "farther") : void 0
		});
		return extendSpecVersion(super.primary(), "2025", color2025);
	}
	primaryDim() {
		return DynamicColor.fromPalette({
			name: "primary_dim",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				if (s.variant === Variant.NEUTRAL) return 85;
				else if (s.variant === Variant.TONAL_SPOT) return tMaxC(s.primaryPalette, 0, 90);
				else return tMaxC(s.primaryPalette);
			},
			isBackground: true,
			background: (s) => this.surfaceContainerHigh(),
			contrastCurve: (s) => getCurve(4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.primaryDim(), this.primary(), 5, "darker", true, "farther")
		});
	}
	onPrimary() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_primary",
			palette: (s) => s.primaryPalette,
			background: (s) => s.platform === "phone" ? this.primary() : this.primaryDim(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.onPrimary(), "2025", color2025);
	}
	primaryContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "primary_container",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				if (s.platform === "watch") return 30;
				else if (s.variant === Variant.NEUTRAL) return s.isDark ? 30 : 90;
				else if (s.variant === Variant.TONAL_SPOT) return s.isDark ? tMinC(s.primaryPalette, 35, 93) : tMaxC(s.primaryPalette, 0, 90);
				else if (s.variant === Variant.EXPRESSIVE) return s.isDark ? tMaxC(s.primaryPalette, 30, 93) : tMaxC(s.primaryPalette, 78, Hct.isCyan(s.primaryPalette.hue) ? 88 : 90);
				else return s.isDark ? tMinC(s.primaryPalette, 66, 93) : tMaxC(s.primaryPalette, 66, Hct.isCyan(s.primaryPalette.hue) ? 88 : 93);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : void 0,
			toneDeltaPair: (s) => s.platform === "phone" ? void 0 : new ToneDeltaPair(this.primaryContainer(), this.primaryDim(), 10, "darker", true, "farther"),
			contrastCurve: (s) => s.platform === "phone" && s.contrastLevel > 0 ? getCurve(1.5) : void 0
		});
		return extendSpecVersion(super.primaryContainer(), "2025", color2025);
	}
	onPrimaryContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_primary_container",
			palette: (s) => s.primaryPalette,
			background: (s) => this.primaryContainer(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.onPrimaryContainer(), "2025", color2025);
	}
	primaryFixed() {
		const color2025 = DynamicColor.fromPalette({
			name: "primary_fixed",
			palette: (s) => s.primaryPalette,
			tone: (s) => {
				let tempS = Object.assign({}, s, {
					isDark: false,
					contrastLevel: 0
				});
				return this.primaryContainer().getTone(tempS);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : void 0,
			contrastCurve: (s) => s.platform === "phone" && s.contrastLevel > 0 ? getCurve(1.5) : void 0
		});
		return extendSpecVersion(super.primaryFixed(), "2025", color2025);
	}
	primaryFixedDim() {
		const color2025 = DynamicColor.fromPalette({
			name: "primary_fixed_dim",
			palette: (s) => s.primaryPalette,
			tone: (s) => this.primaryFixed().getTone(s),
			isBackground: true,
			toneDeltaPair: (s) => new ToneDeltaPair(this.primaryFixedDim(), this.primaryFixed(), 5, "darker", true, "exact")
		});
		return extendSpecVersion(super.primaryFixedDim(), "2025", color2025);
	}
	onPrimaryFixed() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_primary_fixed",
			palette: (s) => s.primaryPalette,
			background: (s) => this.primaryFixedDim(),
			contrastCurve: (s) => getCurve(7)
		});
		return extendSpecVersion(super.onPrimaryFixed(), "2025", color2025);
	}
	onPrimaryFixedVariant() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_primary_fixed_variant",
			palette: (s) => s.primaryPalette,
			background: (s) => this.primaryFixedDim(),
			contrastCurve: (s) => getCurve(4.5)
		});
		return extendSpecVersion(super.onPrimaryFixedVariant(), "2025", color2025);
	}
	inversePrimary() {
		const color2025 = DynamicColor.fromPalette({
			name: "inverse_primary",
			palette: (s) => s.primaryPalette,
			tone: (s) => tMaxC(s.primaryPalette),
			background: (s) => this.inverseSurface(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.inversePrimary(), "2025", color2025);
	}
	secondary() {
		const color2025 = DynamicColor.fromPalette({
			name: "secondary",
			palette: (s) => s.secondaryPalette,
			tone: (s) => {
				if (s.platform === "watch") return s.variant === Variant.NEUTRAL ? 90 : tMaxC(s.secondaryPalette, 0, 90);
				else if (s.variant === Variant.NEUTRAL) return s.isDark ? tMinC(s.secondaryPalette, 0, 98) : tMaxC(s.secondaryPalette);
				else if (s.variant === Variant.VIBRANT) return tMaxC(s.secondaryPalette, 0, s.isDark ? 90 : 98);
				else return s.isDark ? 80 : tMaxC(s.secondaryPalette);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(4.5) : getCurve(7),
			toneDeltaPair: (s) => s.platform === "phone" ? new ToneDeltaPair(this.secondaryContainer(), this.secondary(), 5, "relative_lighter", true, "farther") : void 0
		});
		return extendSpecVersion(super.secondary(), "2025", color2025);
	}
	secondaryDim() {
		return DynamicColor.fromPalette({
			name: "secondary_dim",
			palette: (s) => s.secondaryPalette,
			tone: (s) => {
				if (s.variant === Variant.NEUTRAL) return 85;
				else return tMaxC(s.secondaryPalette, 0, 90);
			},
			isBackground: true,
			background: (s) => this.surfaceContainerHigh(),
			contrastCurve: (s) => getCurve(4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.secondaryDim(), this.secondary(), 5, "darker", true, "farther")
		});
	}
	onSecondary() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_secondary",
			palette: (s) => s.secondaryPalette,
			background: (s) => s.platform === "phone" ? this.secondary() : this.secondaryDim(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.onSecondary(), "2025", color2025);
	}
	secondaryContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "secondary_container",
			palette: (s) => s.secondaryPalette,
			tone: (s) => {
				if (s.platform === "watch") return 30;
				else if (s.variant === Variant.VIBRANT) return s.isDark ? tMinC(s.secondaryPalette, 30, 40) : tMaxC(s.secondaryPalette, 84, 90);
				else if (s.variant === Variant.EXPRESSIVE) return s.isDark ? 15 : tMaxC(s.secondaryPalette, 90, 95);
				else return s.isDark ? 25 : 90;
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : void 0,
			toneDeltaPair: (s) => s.platform === "watch" ? new ToneDeltaPair(this.secondaryContainer(), this.secondaryDim(), 10, "darker", true, "farther") : void 0,
			contrastCurve: (s) => s.platform === "phone" && s.contrastLevel > 0 ? getCurve(1.5) : void 0
		});
		return extendSpecVersion(super.secondaryContainer(), "2025", color2025);
	}
	onSecondaryContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_secondary_container",
			palette: (s) => s.secondaryPalette,
			background: (s) => this.secondaryContainer(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.onSecondaryContainer(), "2025", color2025);
	}
	secondaryFixed() {
		const color2025 = DynamicColor.fromPalette({
			name: "secondary_fixed",
			palette: (s) => s.secondaryPalette,
			tone: (s) => {
				let tempS = Object.assign({}, s, {
					isDark: false,
					contrastLevel: 0
				});
				return this.secondaryContainer().getTone(tempS);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : void 0,
			contrastCurve: (s) => s.platform === "phone" && s.contrastLevel > 0 ? getCurve(1.5) : void 0
		});
		return extendSpecVersion(super.secondaryFixed(), "2025", color2025);
	}
	secondaryFixedDim() {
		const color2025 = DynamicColor.fromPalette({
			name: "secondary_fixed_dim",
			palette: (s) => s.secondaryPalette,
			tone: (s) => this.secondaryFixed().getTone(s),
			isBackground: true,
			toneDeltaPair: (s) => new ToneDeltaPair(this.secondaryFixedDim(), this.secondaryFixed(), 5, "darker", true, "exact")
		});
		return extendSpecVersion(super.secondaryFixedDim(), "2025", color2025);
	}
	onSecondaryFixed() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_secondary_fixed",
			palette: (s) => s.secondaryPalette,
			background: (s) => this.secondaryFixedDim(),
			contrastCurve: (s) => getCurve(7)
		});
		return extendSpecVersion(super.onSecondaryFixed(), "2025", color2025);
	}
	onSecondaryFixedVariant() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_secondary_fixed_variant",
			palette: (s) => s.secondaryPalette,
			background: (s) => this.secondaryFixedDim(),
			contrastCurve: (s) => getCurve(4.5)
		});
		return extendSpecVersion(super.onSecondaryFixedVariant(), "2025", color2025);
	}
	tertiary() {
		const color2025 = DynamicColor.fromPalette({
			name: "tertiary",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				if (s.platform === "watch") return s.variant === Variant.TONAL_SPOT ? tMaxC(s.tertiaryPalette, 0, 90) : tMaxC(s.tertiaryPalette);
				else if (s.variant === Variant.EXPRESSIVE || s.variant === Variant.VIBRANT) return tMaxC(s.tertiaryPalette, 0, Hct.isCyan(s.tertiaryPalette.hue) ? 88 : s.isDark ? 98 : 100);
				else return s.isDark ? tMaxC(s.tertiaryPalette, 0, 98) : tMaxC(s.tertiaryPalette);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(4.5) : getCurve(7),
			toneDeltaPair: (s) => s.platform === "phone" ? new ToneDeltaPair(this.tertiaryContainer(), this.tertiary(), 5, "relative_lighter", true, "farther") : void 0
		});
		return extendSpecVersion(super.tertiary(), "2025", color2025);
	}
	tertiaryDim() {
		return DynamicColor.fromPalette({
			name: "tertiary_dim",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				if (s.variant === Variant.TONAL_SPOT) return tMaxC(s.tertiaryPalette, 0, 90);
				else return tMaxC(s.tertiaryPalette);
			},
			isBackground: true,
			background: (s) => this.surfaceContainerHigh(),
			contrastCurve: (s) => getCurve(4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.tertiaryDim(), this.tertiary(), 5, "darker", true, "farther")
		});
	}
	onTertiary() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_tertiary",
			palette: (s) => s.tertiaryPalette,
			background: (s) => s.platform === "phone" ? this.tertiary() : this.tertiaryDim(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.onTertiary(), "2025", color2025);
	}
	tertiaryContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "tertiary_container",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				if (s.platform === "watch") return s.variant === Variant.TONAL_SPOT ? tMaxC(s.tertiaryPalette, 0, 90) : tMaxC(s.tertiaryPalette);
				else if (s.variant === Variant.NEUTRAL) return s.isDark ? tMaxC(s.tertiaryPalette, 0, 93) : tMaxC(s.tertiaryPalette, 0, 96);
				else if (s.variant === Variant.TONAL_SPOT) return tMaxC(s.tertiaryPalette, 0, s.isDark ? 93 : 100);
				else if (s.variant === Variant.EXPRESSIVE) return tMaxC(s.tertiaryPalette, 75, Hct.isCyan(s.tertiaryPalette.hue) ? 88 : s.isDark ? 93 : 100);
				else return s.isDark ? tMaxC(s.tertiaryPalette, 0, 93) : tMaxC(s.tertiaryPalette, 72, 100);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : void 0,
			toneDeltaPair: (s) => s.platform === "watch" ? new ToneDeltaPair(this.tertiaryContainer(), this.tertiaryDim(), 10, "darker", true, "farther") : void 0,
			contrastCurve: (s) => s.platform === "phone" && s.contrastLevel > 0 ? getCurve(1.5) : void 0
		});
		return extendSpecVersion(super.tertiaryContainer(), "2025", color2025);
	}
	onTertiaryContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_tertiary_container",
			palette: (s) => s.tertiaryPalette,
			background: (s) => this.tertiaryContainer(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.onTertiaryContainer(), "2025", color2025);
	}
	tertiaryFixed() {
		const color2025 = DynamicColor.fromPalette({
			name: "tertiary_fixed",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => {
				let tempS = Object.assign({}, s, {
					isDark: false,
					contrastLevel: 0
				});
				return this.tertiaryContainer().getTone(tempS);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : void 0,
			contrastCurve: (s) => s.platform === "phone" && s.contrastLevel > 0 ? getCurve(1.5) : void 0
		});
		return extendSpecVersion(super.tertiaryFixed(), "2025", color2025);
	}
	tertiaryFixedDim() {
		const color2025 = DynamicColor.fromPalette({
			name: "tertiary_fixed_dim",
			palette: (s) => s.tertiaryPalette,
			tone: (s) => this.tertiaryFixed().getTone(s),
			isBackground: true,
			toneDeltaPair: (s) => new ToneDeltaPair(this.tertiaryFixedDim(), this.tertiaryFixed(), 5, "darker", true, "exact")
		});
		return extendSpecVersion(super.tertiaryFixedDim(), "2025", color2025);
	}
	onTertiaryFixed() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_tertiary_fixed",
			palette: (s) => s.tertiaryPalette,
			background: (s) => this.tertiaryFixedDim(),
			contrastCurve: (s) => getCurve(7)
		});
		return extendSpecVersion(super.onTertiaryFixed(), "2025", color2025);
	}
	onTertiaryFixedVariant() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_tertiary_fixed_variant",
			palette: (s) => s.tertiaryPalette,
			background: (s) => this.tertiaryFixedDim(),
			contrastCurve: (s) => getCurve(4.5)
		});
		return extendSpecVersion(super.onTertiaryFixedVariant(), "2025", color2025);
	}
	error() {
		const color2025 = DynamicColor.fromPalette({
			name: "error",
			palette: (s) => s.errorPalette,
			tone: (s) => {
				if (s.platform === "phone") return s.isDark ? tMinC(s.errorPalette, 0, 98) : tMaxC(s.errorPalette);
				else return tMinC(s.errorPalette);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : this.surfaceContainerHigh(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(4.5) : getCurve(7),
			toneDeltaPair: (s) => s.platform === "phone" ? new ToneDeltaPair(this.errorContainer(), this.error(), 5, "relative_lighter", true, "farther") : void 0
		});
		return extendSpecVersion(super.error(), "2025", color2025);
	}
	errorDim() {
		return DynamicColor.fromPalette({
			name: "error_dim",
			palette: (s) => s.errorPalette,
			tone: (s) => tMinC(s.errorPalette),
			isBackground: true,
			background: (s) => this.surfaceContainerHigh(),
			contrastCurve: (s) => getCurve(4.5),
			toneDeltaPair: (s) => new ToneDeltaPair(this.errorDim(), this.error(), 5, "darker", true, "farther")
		});
	}
	onError() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_error",
			palette: (s) => s.errorPalette,
			background: (s) => s.platform === "phone" ? this.error() : this.errorDim(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(6) : getCurve(7)
		});
		return extendSpecVersion(super.onError(), "2025", color2025);
	}
	errorContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "error_container",
			palette: (s) => s.errorPalette,
			tone: (s) => {
				if (s.platform === "watch") return 30;
				else return s.isDark ? tMinC(s.errorPalette, 30, 93) : tMaxC(s.errorPalette, 0, 90);
			},
			isBackground: true,
			background: (s) => s.platform === "phone" ? this.highestSurface(s) : void 0,
			toneDeltaPair: (s) => s.platform === "watch" ? new ToneDeltaPair(this.errorContainer(), this.errorDim(), 10, "darker", true, "farther") : void 0,
			contrastCurve: (s) => s.platform === "phone" && s.contrastLevel > 0 ? getCurve(1.5) : void 0
		});
		return extendSpecVersion(super.errorContainer(), "2025", color2025);
	}
	onErrorContainer() {
		const color2025 = DynamicColor.fromPalette({
			name: "on_error_container",
			palette: (s) => s.errorPalette,
			background: (s) => this.errorContainer(),
			contrastCurve: (s) => s.platform === "phone" ? getCurve(4.5) : getCurve(7)
		});
		return extendSpecVersion(super.onErrorContainer(), "2025", color2025);
	}
	surfaceVariant() {
		const color2025 = Object.assign(this.surfaceContainerHighest().clone(), { name: "surface_variant" });
		return extendSpecVersion(super.surfaceVariant(), "2025", color2025);
	}
	surfaceTint() {
		const color2025 = Object.assign(this.primary().clone(), { name: "surface_tint" });
		return extendSpecVersion(super.surfaceTint(), "2025", color2025);
	}
	background() {
		const color2025 = Object.assign(this.surface().clone(), { name: "background" });
		return extendSpecVersion(super.background(), "2025", color2025);
	}
	onBackground() {
		const color2025 = Object.assign(this.onSurface().clone(), {
			name: "on_background",
			tone: (s) => {
				return s.platform === "watch" ? 100 : this.onSurface().getTone(s);
			}
		});
		return extendSpecVersion(super.onBackground(), "2025", color2025);
	}
};
// node_modules/@material/material-color-utilities/dynamiccolor/material_dynamic_colors.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var MaterialDynamicColors = class MaterialDynamicColors {
	constructor() {
		this.allColors = [
			this.background(),
			this.onBackground(),
			this.surface(),
			this.surfaceDim(),
			this.surfaceBright(),
			this.surfaceContainerLowest(),
			this.surfaceContainerLow(),
			this.surfaceContainer(),
			this.surfaceContainerHigh(),
			this.surfaceContainerHighest(),
			this.onSurface(),
			this.onSurfaceVariant(),
			this.outline(),
			this.outlineVariant(),
			this.inverseSurface(),
			this.inverseOnSurface(),
			this.primary(),
			this.primaryDim(),
			this.onPrimary(),
			this.primaryContainer(),
			this.onPrimaryContainer(),
			this.primaryFixed(),
			this.primaryFixedDim(),
			this.onPrimaryFixed(),
			this.onPrimaryFixedVariant(),
			this.inversePrimary(),
			this.secondary(),
			this.secondaryDim(),
			this.onSecondary(),
			this.secondaryContainer(),
			this.onSecondaryContainer(),
			this.secondaryFixed(),
			this.secondaryFixedDim(),
			this.onSecondaryFixed(),
			this.onSecondaryFixedVariant(),
			this.tertiary(),
			this.tertiaryDim(),
			this.onTertiary(),
			this.tertiaryContainer(),
			this.onTertiaryContainer(),
			this.tertiaryFixed(),
			this.tertiaryFixedDim(),
			this.onTertiaryFixed(),
			this.onTertiaryFixedVariant(),
			this.error(),
			this.errorDim(),
			this.onError(),
			this.errorContainer(),
			this.onErrorContainer()
		].filter((c) => c !== void 0);
	}
	highestSurface(s) {
		return MaterialDynamicColors.colorSpec.highestSurface(s);
	}
	primaryPaletteKeyColor() {
		return MaterialDynamicColors.colorSpec.primaryPaletteKeyColor();
	}
	secondaryPaletteKeyColor() {
		return MaterialDynamicColors.colorSpec.secondaryPaletteKeyColor();
	}
	tertiaryPaletteKeyColor() {
		return MaterialDynamicColors.colorSpec.tertiaryPaletteKeyColor();
	}
	neutralPaletteKeyColor() {
		return MaterialDynamicColors.colorSpec.neutralPaletteKeyColor();
	}
	neutralVariantPaletteKeyColor() {
		return MaterialDynamicColors.colorSpec.neutralVariantPaletteKeyColor();
	}
	errorPaletteKeyColor() {
		return MaterialDynamicColors.colorSpec.errorPaletteKeyColor();
	}
	background() {
		return MaterialDynamicColors.colorSpec.background();
	}
	onBackground() {
		return MaterialDynamicColors.colorSpec.onBackground();
	}
	surface() {
		return MaterialDynamicColors.colorSpec.surface();
	}
	surfaceDim() {
		return MaterialDynamicColors.colorSpec.surfaceDim();
	}
	surfaceBright() {
		return MaterialDynamicColors.colorSpec.surfaceBright();
	}
	surfaceContainerLowest() {
		return MaterialDynamicColors.colorSpec.surfaceContainerLowest();
	}
	surfaceContainerLow() {
		return MaterialDynamicColors.colorSpec.surfaceContainerLow();
	}
	surfaceContainer() {
		return MaterialDynamicColors.colorSpec.surfaceContainer();
	}
	surfaceContainerHigh() {
		return MaterialDynamicColors.colorSpec.surfaceContainerHigh();
	}
	surfaceContainerHighest() {
		return MaterialDynamicColors.colorSpec.surfaceContainerHighest();
	}
	onSurface() {
		return MaterialDynamicColors.colorSpec.onSurface();
	}
	surfaceVariant() {
		return MaterialDynamicColors.colorSpec.surfaceVariant();
	}
	onSurfaceVariant() {
		return MaterialDynamicColors.colorSpec.onSurfaceVariant();
	}
	outline() {
		return MaterialDynamicColors.colorSpec.outline();
	}
	outlineVariant() {
		return MaterialDynamicColors.colorSpec.outlineVariant();
	}
	inverseSurface() {
		return MaterialDynamicColors.colorSpec.inverseSurface();
	}
	inverseOnSurface() {
		return MaterialDynamicColors.colorSpec.inverseOnSurface();
	}
	shadow() {
		return MaterialDynamicColors.colorSpec.shadow();
	}
	scrim() {
		return MaterialDynamicColors.colorSpec.scrim();
	}
	surfaceTint() {
		return MaterialDynamicColors.colorSpec.surfaceTint();
	}
	primary() {
		return MaterialDynamicColors.colorSpec.primary();
	}
	primaryDim() {
		return MaterialDynamicColors.colorSpec.primaryDim();
	}
	onPrimary() {
		return MaterialDynamicColors.colorSpec.onPrimary();
	}
	primaryContainer() {
		return MaterialDynamicColors.colorSpec.primaryContainer();
	}
	onPrimaryContainer() {
		return MaterialDynamicColors.colorSpec.onPrimaryContainer();
	}
	inversePrimary() {
		return MaterialDynamicColors.colorSpec.inversePrimary();
	}
	primaryFixed() {
		return MaterialDynamicColors.colorSpec.primaryFixed();
	}
	primaryFixedDim() {
		return MaterialDynamicColors.colorSpec.primaryFixedDim();
	}
	onPrimaryFixed() {
		return MaterialDynamicColors.colorSpec.onPrimaryFixed();
	}
	onPrimaryFixedVariant() {
		return MaterialDynamicColors.colorSpec.onPrimaryFixedVariant();
	}
	secondary() {
		return MaterialDynamicColors.colorSpec.secondary();
	}
	secondaryDim() {
		return MaterialDynamicColors.colorSpec.secondaryDim();
	}
	onSecondary() {
		return MaterialDynamicColors.colorSpec.onSecondary();
	}
	secondaryContainer() {
		return MaterialDynamicColors.colorSpec.secondaryContainer();
	}
	onSecondaryContainer() {
		return MaterialDynamicColors.colorSpec.onSecondaryContainer();
	}
	secondaryFixed() {
		return MaterialDynamicColors.colorSpec.secondaryFixed();
	}
	secondaryFixedDim() {
		return MaterialDynamicColors.colorSpec.secondaryFixedDim();
	}
	onSecondaryFixed() {
		return MaterialDynamicColors.colorSpec.onSecondaryFixed();
	}
	onSecondaryFixedVariant() {
		return MaterialDynamicColors.colorSpec.onSecondaryFixedVariant();
	}
	tertiary() {
		return MaterialDynamicColors.colorSpec.tertiary();
	}
	tertiaryDim() {
		return MaterialDynamicColors.colorSpec.tertiaryDim();
	}
	onTertiary() {
		return MaterialDynamicColors.colorSpec.onTertiary();
	}
	tertiaryContainer() {
		return MaterialDynamicColors.colorSpec.tertiaryContainer();
	}
	onTertiaryContainer() {
		return MaterialDynamicColors.colorSpec.onTertiaryContainer();
	}
	tertiaryFixed() {
		return MaterialDynamicColors.colorSpec.tertiaryFixed();
	}
	tertiaryFixedDim() {
		return MaterialDynamicColors.colorSpec.tertiaryFixedDim();
	}
	onTertiaryFixed() {
		return MaterialDynamicColors.colorSpec.onTertiaryFixed();
	}
	onTertiaryFixedVariant() {
		return MaterialDynamicColors.colorSpec.onTertiaryFixedVariant();
	}
	error() {
		return MaterialDynamicColors.colorSpec.error();
	}
	errorDim() {
		return MaterialDynamicColors.colorSpec.errorDim();
	}
	onError() {
		return MaterialDynamicColors.colorSpec.onError();
	}
	errorContainer() {
		return MaterialDynamicColors.colorSpec.errorContainer();
	}
	onErrorContainer() {
		return MaterialDynamicColors.colorSpec.onErrorContainer();
	}
	static highestSurface(s) {
		return MaterialDynamicColors.colorSpec.highestSurface(s);
	}
};
MaterialDynamicColors.contentAccentToneDelta = 15;
MaterialDynamicColors.colorSpec = new ColorSpecDelegateImpl2025();
MaterialDynamicColors.primaryPaletteKeyColor = MaterialDynamicColors.colorSpec.primaryPaletteKeyColor();
MaterialDynamicColors.secondaryPaletteKeyColor = MaterialDynamicColors.colorSpec.secondaryPaletteKeyColor();
MaterialDynamicColors.tertiaryPaletteKeyColor = MaterialDynamicColors.colorSpec.tertiaryPaletteKeyColor();
MaterialDynamicColors.neutralPaletteKeyColor = MaterialDynamicColors.colorSpec.neutralPaletteKeyColor();
MaterialDynamicColors.neutralVariantPaletteKeyColor = MaterialDynamicColors.colorSpec.neutralVariantPaletteKeyColor();
MaterialDynamicColors.background = MaterialDynamicColors.colorSpec.background();
MaterialDynamicColors.onBackground = MaterialDynamicColors.colorSpec.onBackground();
MaterialDynamicColors.surface = MaterialDynamicColors.colorSpec.surface();
MaterialDynamicColors.surfaceDim = MaterialDynamicColors.colorSpec.surfaceDim();
MaterialDynamicColors.surfaceBright = MaterialDynamicColors.colorSpec.surfaceBright();
MaterialDynamicColors.surfaceContainerLowest = MaterialDynamicColors.colorSpec.surfaceContainerLowest();
MaterialDynamicColors.surfaceContainerLow = MaterialDynamicColors.colorSpec.surfaceContainerLow();
MaterialDynamicColors.surfaceContainer = MaterialDynamicColors.colorSpec.surfaceContainer();
MaterialDynamicColors.surfaceContainerHigh = MaterialDynamicColors.colorSpec.surfaceContainerHigh();
MaterialDynamicColors.surfaceContainerHighest = MaterialDynamicColors.colorSpec.surfaceContainerHighest();
MaterialDynamicColors.onSurface = MaterialDynamicColors.colorSpec.onSurface();
MaterialDynamicColors.surfaceVariant = MaterialDynamicColors.colorSpec.surfaceVariant();
MaterialDynamicColors.onSurfaceVariant = MaterialDynamicColors.colorSpec.onSurfaceVariant();
MaterialDynamicColors.inverseSurface = MaterialDynamicColors.colorSpec.inverseSurface();
MaterialDynamicColors.inverseOnSurface = MaterialDynamicColors.colorSpec.inverseOnSurface();
MaterialDynamicColors.outline = MaterialDynamicColors.colorSpec.outline();
MaterialDynamicColors.outlineVariant = MaterialDynamicColors.colorSpec.outlineVariant();
MaterialDynamicColors.shadow = MaterialDynamicColors.colorSpec.shadow();
MaterialDynamicColors.scrim = MaterialDynamicColors.colorSpec.scrim();
MaterialDynamicColors.surfaceTint = MaterialDynamicColors.colorSpec.surfaceTint();
MaterialDynamicColors.primary = MaterialDynamicColors.colorSpec.primary();
MaterialDynamicColors.onPrimary = MaterialDynamicColors.colorSpec.onPrimary();
MaterialDynamicColors.primaryContainer = MaterialDynamicColors.colorSpec.primaryContainer();
MaterialDynamicColors.onPrimaryContainer = MaterialDynamicColors.colorSpec.onPrimaryContainer();
MaterialDynamicColors.inversePrimary = MaterialDynamicColors.colorSpec.inversePrimary();
MaterialDynamicColors.secondary = MaterialDynamicColors.colorSpec.secondary();
MaterialDynamicColors.onSecondary = MaterialDynamicColors.colorSpec.onSecondary();
MaterialDynamicColors.secondaryContainer = MaterialDynamicColors.colorSpec.secondaryContainer();
MaterialDynamicColors.onSecondaryContainer = MaterialDynamicColors.colorSpec.onSecondaryContainer();
MaterialDynamicColors.tertiary = MaterialDynamicColors.colorSpec.tertiary();
MaterialDynamicColors.onTertiary = MaterialDynamicColors.colorSpec.onTertiary();
MaterialDynamicColors.tertiaryContainer = MaterialDynamicColors.colorSpec.tertiaryContainer();
MaterialDynamicColors.onTertiaryContainer = MaterialDynamicColors.colorSpec.onTertiaryContainer();
MaterialDynamicColors.error = MaterialDynamicColors.colorSpec.error();
MaterialDynamicColors.onError = MaterialDynamicColors.colorSpec.onError();
MaterialDynamicColors.errorContainer = MaterialDynamicColors.colorSpec.errorContainer();
MaterialDynamicColors.onErrorContainer = MaterialDynamicColors.colorSpec.onErrorContainer();
MaterialDynamicColors.primaryFixed = MaterialDynamicColors.colorSpec.primaryFixed();
MaterialDynamicColors.primaryFixedDim = MaterialDynamicColors.colorSpec.primaryFixedDim();
MaterialDynamicColors.onPrimaryFixed = MaterialDynamicColors.colorSpec.onPrimaryFixed();
MaterialDynamicColors.onPrimaryFixedVariant = MaterialDynamicColors.colorSpec.onPrimaryFixedVariant();
MaterialDynamicColors.secondaryFixed = MaterialDynamicColors.colorSpec.secondaryFixed();
MaterialDynamicColors.secondaryFixedDim = MaterialDynamicColors.colorSpec.secondaryFixedDim();
MaterialDynamicColors.onSecondaryFixed = MaterialDynamicColors.colorSpec.onSecondaryFixed();
MaterialDynamicColors.onSecondaryFixedVariant = MaterialDynamicColors.colorSpec.onSecondaryFixedVariant();
MaterialDynamicColors.tertiaryFixed = MaterialDynamicColors.colorSpec.tertiaryFixed();
MaterialDynamicColors.tertiaryFixedDim = MaterialDynamicColors.colorSpec.tertiaryFixedDim();
MaterialDynamicColors.onTertiaryFixed = MaterialDynamicColors.colorSpec.onTertiaryFixed();
MaterialDynamicColors.onTertiaryFixedVariant = MaterialDynamicColors.colorSpec.onTertiaryFixedVariant();
// node_modules/@material/material-color-utilities/dynamiccolor/dynamic_scheme.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var DynamicScheme = class DynamicScheme {
	static maybeFallbackSpecVersion(specVersion, variant) {
		switch (variant) {
			case Variant.EXPRESSIVE:
			case Variant.VIBRANT:
			case Variant.TONAL_SPOT:
			case Variant.NEUTRAL: return specVersion;
			default: return "2021";
		}
	}
	constructor(args) {
		this.sourceColorArgb = args.sourceColorHct.toInt();
		this.variant = args.variant;
		this.contrastLevel = args.contrastLevel;
		this.isDark = args.isDark;
		this.platform = args.platform ?? "phone";
		this.specVersion = DynamicScheme.maybeFallbackSpecVersion(args.specVersion ?? "2021", this.variant);
		this.sourceColorHct = args.sourceColorHct;
		this.primaryPalette = args.primaryPalette ?? getSpec(this.specVersion).getPrimaryPalette(this.variant, args.sourceColorHct, this.isDark, this.platform, this.contrastLevel);
		this.secondaryPalette = args.secondaryPalette ?? getSpec(this.specVersion).getSecondaryPalette(this.variant, args.sourceColorHct, this.isDark, this.platform, this.contrastLevel);
		this.tertiaryPalette = args.tertiaryPalette ?? getSpec(this.specVersion).getTertiaryPalette(this.variant, args.sourceColorHct, this.isDark, this.platform, this.contrastLevel);
		this.neutralPalette = args.neutralPalette ?? getSpec(this.specVersion).getNeutralPalette(this.variant, args.sourceColorHct, this.isDark, this.platform, this.contrastLevel);
		this.neutralVariantPalette = args.neutralVariantPalette ?? getSpec(this.specVersion).getNeutralVariantPalette(this.variant, args.sourceColorHct, this.isDark, this.platform, this.contrastLevel);
		this.errorPalette = args.errorPalette ?? getSpec(this.specVersion).getErrorPalette(this.variant, args.sourceColorHct, this.isDark, this.platform, this.contrastLevel) ?? TonalPalette.fromHueAndChroma(25, 84);
		this.colors = new MaterialDynamicColors();
	}
	toString() {
		return `Scheme: variant=${Variant[this.variant]}, mode=${this.isDark ? "dark" : "light"}, platform=${this.platform}, contrastLevel=${this.contrastLevel.toFixed(1)}, seed=${this.sourceColorHct.toString()}, specVersion=${this.specVersion}`;
	}
	static getPiecewiseHue(sourceColorHct, hueBreakpoints, hues) {
		const size = Math.min(hueBreakpoints.length - 1, hues.length);
		const sourceHue = sourceColorHct.hue;
		for (let i = 0; i < size; i++) if (sourceHue >= hueBreakpoints[i] && sourceHue < hueBreakpoints[i + 1]) return sanitizeDegreesDouble(hues[i]);
		return sourceHue;
	}
	static getRotatedHue(sourceColorHct, hueBreakpoints, rotations) {
		let rotation = DynamicScheme.getPiecewiseHue(sourceColorHct, hueBreakpoints, rotations);
		if (Math.min(hueBreakpoints.length - 1, rotations.length) <= 0) rotation = 0;
		return sanitizeDegreesDouble(sourceColorHct.hue + rotation);
	}
	getArgb(dynamicColor) {
		return dynamicColor.getArgb(this);
	}
	getHct(dynamicColor) {
		return dynamicColor.getHct(this);
	}
	get primaryPaletteKeyColor() {
		return this.getArgb(this.colors.primaryPaletteKeyColor());
	}
	get secondaryPaletteKeyColor() {
		return this.getArgb(this.colors.secondaryPaletteKeyColor());
	}
	get tertiaryPaletteKeyColor() {
		return this.getArgb(this.colors.tertiaryPaletteKeyColor());
	}
	get neutralPaletteKeyColor() {
		return this.getArgb(this.colors.neutralPaletteKeyColor());
	}
	get neutralVariantPaletteKeyColor() {
		return this.getArgb(this.colors.neutralVariantPaletteKeyColor());
	}
	get errorPaletteKeyColor() {
		return this.getArgb(this.colors.errorPaletteKeyColor());
	}
	get background() {
		return this.getArgb(this.colors.background());
	}
	get onBackground() {
		return this.getArgb(this.colors.onBackground());
	}
	get surface() {
		return this.getArgb(this.colors.surface());
	}
	get surfaceDim() {
		return this.getArgb(this.colors.surfaceDim());
	}
	get surfaceBright() {
		return this.getArgb(this.colors.surfaceBright());
	}
	get surfaceContainerLowest() {
		return this.getArgb(this.colors.surfaceContainerLowest());
	}
	get surfaceContainerLow() {
		return this.getArgb(this.colors.surfaceContainerLow());
	}
	get surfaceContainer() {
		return this.getArgb(this.colors.surfaceContainer());
	}
	get surfaceContainerHigh() {
		return this.getArgb(this.colors.surfaceContainerHigh());
	}
	get surfaceContainerHighest() {
		return this.getArgb(this.colors.surfaceContainerHighest());
	}
	get onSurface() {
		return this.getArgb(this.colors.onSurface());
	}
	get surfaceVariant() {
		return this.getArgb(this.colors.surfaceVariant());
	}
	get onSurfaceVariant() {
		return this.getArgb(this.colors.onSurfaceVariant());
	}
	get inverseSurface() {
		return this.getArgb(this.colors.inverseSurface());
	}
	get inverseOnSurface() {
		return this.getArgb(this.colors.inverseOnSurface());
	}
	get outline() {
		return this.getArgb(this.colors.outline());
	}
	get outlineVariant() {
		return this.getArgb(this.colors.outlineVariant());
	}
	get shadow() {
		return this.getArgb(this.colors.shadow());
	}
	get scrim() {
		return this.getArgb(this.colors.scrim());
	}
	get surfaceTint() {
		return this.getArgb(this.colors.surfaceTint());
	}
	get primary() {
		return this.getArgb(this.colors.primary());
	}
	get primaryDim() {
		const primaryDim = this.colors.primaryDim();
		if (primaryDim === void 0) throw new Error("`primaryDim` color is undefined prior to 2025 spec.");
		return this.getArgb(primaryDim);
	}
	get onPrimary() {
		return this.getArgb(this.colors.onPrimary());
	}
	get primaryContainer() {
		return this.getArgb(this.colors.primaryContainer());
	}
	get onPrimaryContainer() {
		return this.getArgb(this.colors.onPrimaryContainer());
	}
	get primaryFixed() {
		return this.getArgb(this.colors.primaryFixed());
	}
	get primaryFixedDim() {
		return this.getArgb(this.colors.primaryFixedDim());
	}
	get onPrimaryFixed() {
		return this.getArgb(this.colors.onPrimaryFixed());
	}
	get onPrimaryFixedVariant() {
		return this.getArgb(this.colors.onPrimaryFixedVariant());
	}
	get inversePrimary() {
		return this.getArgb(this.colors.inversePrimary());
	}
	get secondary() {
		return this.getArgb(this.colors.secondary());
	}
	get secondaryDim() {
		const secondaryDim = this.colors.secondaryDim();
		if (secondaryDim === void 0) throw new Error("`secondaryDim` color is undefined prior to 2025 spec.");
		return this.getArgb(secondaryDim);
	}
	get onSecondary() {
		return this.getArgb(this.colors.onSecondary());
	}
	get secondaryContainer() {
		return this.getArgb(this.colors.secondaryContainer());
	}
	get onSecondaryContainer() {
		return this.getArgb(this.colors.onSecondaryContainer());
	}
	get secondaryFixed() {
		return this.getArgb(this.colors.secondaryFixed());
	}
	get secondaryFixedDim() {
		return this.getArgb(this.colors.secondaryFixedDim());
	}
	get onSecondaryFixed() {
		return this.getArgb(this.colors.onSecondaryFixed());
	}
	get onSecondaryFixedVariant() {
		return this.getArgb(this.colors.onSecondaryFixedVariant());
	}
	get tertiary() {
		return this.getArgb(this.colors.tertiary());
	}
	get tertiaryDim() {
		const tertiaryDim = this.colors.tertiaryDim();
		if (tertiaryDim === void 0) throw new Error("`tertiaryDim` color is undefined prior to 2025 spec.");
		return this.getArgb(tertiaryDim);
	}
	get onTertiary() {
		return this.getArgb(this.colors.onTertiary());
	}
	get tertiaryContainer() {
		return this.getArgb(this.colors.tertiaryContainer());
	}
	get onTertiaryContainer() {
		return this.getArgb(this.colors.onTertiaryContainer());
	}
	get tertiaryFixed() {
		return this.getArgb(this.colors.tertiaryFixed());
	}
	get tertiaryFixedDim() {
		return this.getArgb(this.colors.tertiaryFixedDim());
	}
	get onTertiaryFixed() {
		return this.getArgb(this.colors.onTertiaryFixed());
	}
	get onTertiaryFixedVariant() {
		return this.getArgb(this.colors.onTertiaryFixedVariant());
	}
	get error() {
		return this.getArgb(this.colors.error());
	}
	get errorDim() {
		const errorDim = this.colors.errorDim();
		if (errorDim === void 0) throw new Error("`errorDim` color is undefined prior to 2025 spec.");
		return this.getArgb(errorDim);
	}
	get onError() {
		return this.getArgb(this.colors.onError());
	}
	get errorContainer() {
		return this.getArgb(this.colors.errorContainer());
	}
	get onErrorContainer() {
		return this.getArgb(this.colors.onErrorContainer());
	}
};
DynamicScheme.DEFAULT_SPEC_VERSION = "2021";
DynamicScheme.DEFAULT_PLATFORM = "phone";
var DynamicSchemePalettesDelegateImpl2021 = class {
	getPrimaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.CONTENT:
			case Variant.FIDELITY: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, sourceColorHct.chroma);
			case Variant.FRUIT_SALAD: return TonalPalette.fromHueAndChroma(sanitizeDegreesDouble(sourceColorHct.hue - 50), 48);
			case Variant.MONOCHROME: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 0);
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 12);
			case Variant.RAINBOW: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 48);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 36);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(sanitizeDegreesDouble(sourceColorHct.hue + 240), 40);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 200);
			default: throw new Error(`Unsupported variant: ${variant}`);
		}
	}
	getSecondaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.CONTENT:
			case Variant.FIDELITY: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, Math.max(sourceColorHct.chroma - 32, sourceColorHct.chroma * .5));
			case Variant.FRUIT_SALAD: return TonalPalette.fromHueAndChroma(sanitizeDegreesDouble(sourceColorHct.hue - 50), 36);
			case Variant.MONOCHROME: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 0);
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 8);
			case Variant.RAINBOW: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 16);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 16);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				21,
				51,
				121,
				151,
				191,
				271,
				321,
				360
			], [
				45,
				95,
				45,
				20,
				45,
				90,
				45,
				45,
				45
			]), 24);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				41,
				61,
				101,
				131,
				181,
				251,
				301,
				360
			], [
				18,
				15,
				10,
				12,
				15,
				18,
				15,
				12,
				12
			]), 24);
			default: throw new Error(`Unsupported variant: ${variant}`);
		}
	}
	getTertiaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.CONTENT: return TonalPalette.fromHct(DislikeAnalyzer.fixIfDisliked(new TemperatureCache(sourceColorHct).analogous(3, 6)[2]));
			case Variant.FIDELITY: return TonalPalette.fromHct(DislikeAnalyzer.fixIfDisliked(new TemperatureCache(sourceColorHct).complement));
			case Variant.FRUIT_SALAD: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 36);
			case Variant.MONOCHROME: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 0);
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 16);
			case Variant.RAINBOW:
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sanitizeDegreesDouble(sourceColorHct.hue + 60), 24);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				21,
				51,
				121,
				151,
				191,
				271,
				321,
				360
			], [
				120,
				120,
				20,
				45,
				20,
				15,
				20,
				120,
				120
			]), 32);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				41,
				61,
				101,
				131,
				181,
				251,
				301,
				360
			], [
				35,
				30,
				20,
				25,
				30,
				35,
				30,
				25,
				25
			]), 32);
			default: throw new Error(`Unsupported variant: ${variant}`);
		}
	}
	getNeutralPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.CONTENT:
			case Variant.FIDELITY: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, sourceColorHct.chroma / 8);
			case Variant.FRUIT_SALAD: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 10);
			case Variant.MONOCHROME: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 0);
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 2);
			case Variant.RAINBOW: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 0);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 6);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(sanitizeDegreesDouble(sourceColorHct.hue + 15), 8);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 10);
			default: throw new Error(`Unsupported variant: ${variant}`);
		}
	}
	getNeutralVariantPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.CONTENT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, sourceColorHct.chroma / 8 + 4);
			case Variant.FIDELITY: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, sourceColorHct.chroma / 8 + 4);
			case Variant.FRUIT_SALAD: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 16);
			case Variant.MONOCHROME: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 0);
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 2);
			case Variant.RAINBOW: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 0);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 8);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(sanitizeDegreesDouble(sourceColorHct.hue + 15), 12);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 12);
			default: throw new Error(`Unsupported variant: ${variant}`);
		}
	}
	getErrorPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {}
};
var DynamicSchemePalettesDelegateImpl2025 = class DynamicSchemePalettesDelegateImpl2025 extends DynamicSchemePalettesDelegateImpl2021 {
	getPrimaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, platform === "phone" ? Hct.isBlue(sourceColorHct.hue) ? 12 : 8 : Hct.isBlue(sourceColorHct.hue) ? 16 : 12);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, platform === "phone" && isDark ? 26 : 32);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, platform === "phone" ? isDark ? 36 : 48 : 40);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, platform === "phone" ? 74 : 56);
			default: return super.getPrimaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel);
		}
	}
	getSecondaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, platform === "phone" ? Hct.isBlue(sourceColorHct.hue) ? 6 : 4 : Hct.isBlue(sourceColorHct.hue) ? 10 : 6);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, 16);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				105,
				140,
				204,
				253,
				278,
				300,
				333,
				360
			], [
				-160,
				155,
				-100,
				96,
				-96,
				-156,
				-165,
				-160
			]), platform === "phone" ? isDark ? 16 : 24 : 24);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				38,
				105,
				140,
				333,
				360
			], [
				-14,
				10,
				-14,
				10,
				-14
			]), platform === "phone" ? 56 : 36);
			default: return super.getSecondaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel);
		}
	}
	getTertiaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				38,
				105,
				161,
				204,
				278,
				333,
				360
			], [
				-32,
				26,
				10,
				-39,
				24,
				-15,
				-32
			]), platform === "phone" ? 20 : 36);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				20,
				71,
				161,
				333,
				360
			], [
				-40,
				48,
				-32,
				40,
				-32
			]), platform === "phone" ? 28 : 32);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				105,
				140,
				204,
				253,
				278,
				300,
				333,
				360
			], [
				-165,
				160,
				-105,
				101,
				-101,
				-160,
				-170,
				-165
			]), 48);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(DynamicScheme.getRotatedHue(sourceColorHct, [
				0,
				38,
				71,
				105,
				140,
				161,
				253,
				333,
				360
			], [
				-72,
				35,
				24,
				-24,
				62,
				50,
				62,
				-72
			]), 56);
			default: return super.getTertiaryPalette(variant, sourceColorHct, isDark, platform, contrastLevel);
		}
	}
	static getExpressiveNeutralHue(sourceColorHct) {
		return DynamicScheme.getRotatedHue(sourceColorHct, [
			0,
			71,
			124,
			253,
			278,
			300,
			360
		], [
			10,
			0,
			10,
			0,
			10,
			0
		]);
	}
	static getExpressiveNeutralChroma(sourceColorHct, isDark, platform) {
		const neutralHue = DynamicSchemePalettesDelegateImpl2025.getExpressiveNeutralHue(sourceColorHct);
		return platform === "phone" ? isDark ? Hct.isYellow(neutralHue) ? 6 : 14 : 18 : 12;
	}
	static getVibrantNeutralHue(sourceColorHct) {
		return DynamicScheme.getRotatedHue(sourceColorHct, [
			0,
			38,
			105,
			140,
			333,
			360
		], [
			-14,
			10,
			-14,
			10,
			-14
		]);
	}
	static getVibrantNeutralChroma(sourceColorHct, platform) {
		const neutralHue = DynamicSchemePalettesDelegateImpl2025.getVibrantNeutralHue(sourceColorHct);
		return platform === "phone" ? 28 : Hct.isBlue(neutralHue) ? 28 : 20;
	}
	getNeutralPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, platform === "phone" ? 1.4 : 6);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, platform === "phone" ? 5 : 10);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(DynamicSchemePalettesDelegateImpl2025.getExpressiveNeutralHue(sourceColorHct), DynamicSchemePalettesDelegateImpl2025.getExpressiveNeutralChroma(sourceColorHct, isDark, platform));
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(DynamicSchemePalettesDelegateImpl2025.getVibrantNeutralHue(sourceColorHct), DynamicSchemePalettesDelegateImpl2025.getVibrantNeutralChroma(sourceColorHct, platform));
			default: return super.getNeutralPalette(variant, sourceColorHct, isDark, platform, contrastLevel);
		}
	}
	getNeutralVariantPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		switch (variant) {
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, (platform === "phone" ? 1.4 : 6) * 2.2);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(sourceColorHct.hue, (platform === "phone" ? 5 : 10) * 1.7);
			case Variant.EXPRESSIVE:
				const expressiveNeutralHue = DynamicSchemePalettesDelegateImpl2025.getExpressiveNeutralHue(sourceColorHct);
				const expressiveNeutralChroma = DynamicSchemePalettesDelegateImpl2025.getExpressiveNeutralChroma(sourceColorHct, isDark, platform);
				return TonalPalette.fromHueAndChroma(expressiveNeutralHue, expressiveNeutralChroma * (expressiveNeutralHue >= 105 && expressiveNeutralHue < 125 ? 1.6 : 2.3));
			case Variant.VIBRANT:
				const vibrantNeutralHue = DynamicSchemePalettesDelegateImpl2025.getVibrantNeutralHue(sourceColorHct);
				const vibrantNeutralChroma = DynamicSchemePalettesDelegateImpl2025.getVibrantNeutralChroma(sourceColorHct, platform);
				return TonalPalette.fromHueAndChroma(vibrantNeutralHue, vibrantNeutralChroma * 1.29);
			default: return super.getNeutralVariantPalette(variant, sourceColorHct, isDark, platform, contrastLevel);
		}
	}
	getErrorPalette(variant, sourceColorHct, isDark, platform, contrastLevel) {
		const errorHue = DynamicScheme.getPiecewiseHue(sourceColorHct, [
			0,
			3,
			13,
			23,
			33,
			43,
			153,
			273,
			360
		], [
			12,
			22,
			32,
			12,
			22,
			32,
			22,
			12
		]);
		switch (variant) {
			case Variant.NEUTRAL: return TonalPalette.fromHueAndChroma(errorHue, platform === "phone" ? 50 : 40);
			case Variant.TONAL_SPOT: return TonalPalette.fromHueAndChroma(errorHue, platform === "phone" ? 60 : 48);
			case Variant.EXPRESSIVE: return TonalPalette.fromHueAndChroma(errorHue, platform === "phone" ? 64 : 48);
			case Variant.VIBRANT: return TonalPalette.fromHueAndChroma(errorHue, platform === "phone" ? 80 : 60);
			default: return super.getErrorPalette(variant, sourceColorHct, isDark, platform, contrastLevel);
		}
	}
};
var spec2021 = new DynamicSchemePalettesDelegateImpl2021();
var spec2025 = new DynamicSchemePalettesDelegateImpl2025();
function getSpec(specVersion) {
	return specVersion === "2025" ? spec2025 : spec2021;
}
// node_modules/@material/material-color-utilities/palettes/core_palette.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/quantize/quantizer_map.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var QuantizerMap = class {
	static quantize(pixels) {
		const countByColor = /* @__PURE__ */ new Map();
		for (let i = 0; i < pixels.length; i++) {
			const pixel = pixels[i];
			if (alphaFromArgb(pixel) < 255) continue;
			countByColor.set(pixel, (countByColor.get(pixel) ?? 0) + 1);
		}
		return countByColor;
	}
};
// node_modules/@material/material-color-utilities/quantize/quantizer_wu.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var INDEX_BITS = 5;
var SIDE_LENGTH = 33;
var TOTAL_SIZE = 35937;
var directions = {
	RED: "red",
	GREEN: "green",
	BLUE: "blue"
};
var QuantizerWu = class {
	constructor(weights = [], momentsR = [], momentsG = [], momentsB = [], moments = [], cubes = []) {
		this.weights = weights;
		this.momentsR = momentsR;
		this.momentsG = momentsG;
		this.momentsB = momentsB;
		this.moments = moments;
		this.cubes = cubes;
	}
	quantize(pixels, maxColors) {
		this.constructHistogram(pixels);
		this.computeMoments();
		const createBoxesResult = this.createBoxes(maxColors);
		return this.createResult(createBoxesResult.resultCount);
	}
	constructHistogram(pixels) {
		this.weights = Array.from({ length: TOTAL_SIZE }).fill(0);
		this.momentsR = Array.from({ length: TOTAL_SIZE }).fill(0);
		this.momentsG = Array.from({ length: TOTAL_SIZE }).fill(0);
		this.momentsB = Array.from({ length: TOTAL_SIZE }).fill(0);
		this.moments = Array.from({ length: TOTAL_SIZE }).fill(0);
		const countByColor = QuantizerMap.quantize(pixels);
		for (const [pixel, count] of countByColor.entries()) {
			const red = redFromArgb(pixel);
			const green = greenFromArgb(pixel);
			const blue = blueFromArgb(pixel);
			const bitsToRemove = 3;
			const iR = (red >> bitsToRemove) + 1;
			const iG = (green >> bitsToRemove) + 1;
			const iB = (blue >> bitsToRemove) + 1;
			const index = this.getIndex(iR, iG, iB);
			this.weights[index] = (this.weights[index] ?? 0) + count;
			this.momentsR[index] += count * red;
			this.momentsG[index] += count * green;
			this.momentsB[index] += count * blue;
			this.moments[index] += count * (red * red + green * green + blue * blue);
		}
	}
	computeMoments() {
		for (let r = 1; r < SIDE_LENGTH; r++) {
			const area = Array.from({ length: SIDE_LENGTH }).fill(0);
			const areaR = Array.from({ length: SIDE_LENGTH }).fill(0);
			const areaG = Array.from({ length: SIDE_LENGTH }).fill(0);
			const areaB = Array.from({ length: SIDE_LENGTH }).fill(0);
			const area2 = Array.from({ length: SIDE_LENGTH }).fill(0);
			for (let g = 1; g < SIDE_LENGTH; g++) {
				let line = 0;
				let lineR = 0;
				let lineG = 0;
				let lineB = 0;
				let line2 = 0;
				for (let b = 1; b < SIDE_LENGTH; b++) {
					const index = this.getIndex(r, g, b);
					line += this.weights[index];
					lineR += this.momentsR[index];
					lineG += this.momentsG[index];
					lineB += this.momentsB[index];
					line2 += this.moments[index];
					area[b] += line;
					areaR[b] += lineR;
					areaG[b] += lineG;
					areaB[b] += lineB;
					area2[b] += line2;
					const previousIndex = this.getIndex(r - 1, g, b);
					this.weights[index] = this.weights[previousIndex] + area[b];
					this.momentsR[index] = this.momentsR[previousIndex] + areaR[b];
					this.momentsG[index] = this.momentsG[previousIndex] + areaG[b];
					this.momentsB[index] = this.momentsB[previousIndex] + areaB[b];
					this.moments[index] = this.moments[previousIndex] + area2[b];
				}
			}
		}
	}
	createBoxes(maxColors) {
		this.cubes = Array.from({ length: maxColors }).fill(0).map(() => new Box());
		const volumeVariance = Array.from({ length: maxColors }).fill(0);
		this.cubes[0].r0 = 0;
		this.cubes[0].g0 = 0;
		this.cubes[0].b0 = 0;
		this.cubes[0].r1 = 32;
		this.cubes[0].g1 = 32;
		this.cubes[0].b1 = 32;
		let generatedColorCount = maxColors;
		let next = 0;
		for (let i = 1; i < maxColors; i++) {
			if (this.cut(this.cubes[next], this.cubes[i])) {
				volumeVariance[next] = this.cubes[next].vol > 1 ? this.variance(this.cubes[next]) : 0;
				volumeVariance[i] = this.cubes[i].vol > 1 ? this.variance(this.cubes[i]) : 0;
			} else {
				volumeVariance[next] = 0;
				i--;
			}
			next = 0;
			let temp = volumeVariance[0];
			for (let j = 1; j <= i; j++) if (volumeVariance[j] > temp) {
				temp = volumeVariance[j];
				next = j;
			}
			if (temp <= 0) {
				generatedColorCount = i + 1;
				break;
			}
		}
		return new CreateBoxesResult(maxColors, generatedColorCount);
	}
	createResult(colorCount) {
		const colors = [];
		for (let i = 0; i < colorCount; ++i) {
			const cube = this.cubes[i];
			const weight = this.volume(cube, this.weights);
			if (weight > 0) {
				const r = Math.round(this.volume(cube, this.momentsR) / weight);
				const g = Math.round(this.volume(cube, this.momentsG) / weight);
				const b = Math.round(this.volume(cube, this.momentsB) / weight);
				const color = 255 << 24 | (r & 255) << 16 | (g & 255) << 8 | b & 255;
				colors.push(color);
			}
		}
		return colors;
	}
	variance(cube) {
		const dr = this.volume(cube, this.momentsR);
		const dg = this.volume(cube, this.momentsG);
		const db = this.volume(cube, this.momentsB);
		return this.moments[this.getIndex(cube.r1, cube.g1, cube.b1)] - this.moments[this.getIndex(cube.r1, cube.g1, cube.b0)] - this.moments[this.getIndex(cube.r1, cube.g0, cube.b1)] + this.moments[this.getIndex(cube.r1, cube.g0, cube.b0)] - this.moments[this.getIndex(cube.r0, cube.g1, cube.b1)] + this.moments[this.getIndex(cube.r0, cube.g1, cube.b0)] + this.moments[this.getIndex(cube.r0, cube.g0, cube.b1)] - this.moments[this.getIndex(cube.r0, cube.g0, cube.b0)] - (dr * dr + dg * dg + db * db) / this.volume(cube, this.weights);
	}
	cut(one, two) {
		const wholeR = this.volume(one, this.momentsR);
		const wholeG = this.volume(one, this.momentsG);
		const wholeB = this.volume(one, this.momentsB);
		const wholeW = this.volume(one, this.weights);
		const maxRResult = this.maximize(one, directions.RED, one.r0 + 1, one.r1, wholeR, wholeG, wholeB, wholeW);
		const maxGResult = this.maximize(one, directions.GREEN, one.g0 + 1, one.g1, wholeR, wholeG, wholeB, wholeW);
		const maxBResult = this.maximize(one, directions.BLUE, one.b0 + 1, one.b1, wholeR, wholeG, wholeB, wholeW);
		let direction;
		const maxR = maxRResult.maximum;
		const maxG = maxGResult.maximum;
		const maxB = maxBResult.maximum;
		if (maxR >= maxG && maxR >= maxB) {
			if (maxRResult.cutLocation < 0) return false;
			direction = directions.RED;
		} else if (maxG >= maxR && maxG >= maxB) direction = directions.GREEN;
		else direction = directions.BLUE;
		two.r1 = one.r1;
		two.g1 = one.g1;
		two.b1 = one.b1;
		switch (direction) {
			case directions.RED:
				one.r1 = maxRResult.cutLocation;
				two.r0 = one.r1;
				two.g0 = one.g0;
				two.b0 = one.b0;
				break;
			case directions.GREEN:
				one.g1 = maxGResult.cutLocation;
				two.r0 = one.r0;
				two.g0 = one.g1;
				two.b0 = one.b0;
				break;
			case directions.BLUE:
				one.b1 = maxBResult.cutLocation;
				two.r0 = one.r0;
				two.g0 = one.g0;
				two.b0 = one.b1;
				break;
			default: throw new Error("unexpected direction " + direction);
		}
		one.vol = (one.r1 - one.r0) * (one.g1 - one.g0) * (one.b1 - one.b0);
		two.vol = (two.r1 - two.r0) * (two.g1 - two.g0) * (two.b1 - two.b0);
		return true;
	}
	maximize(cube, direction, first, last, wholeR, wholeG, wholeB, wholeW) {
		const bottomR = this.bottom(cube, direction, this.momentsR);
		const bottomG = this.bottom(cube, direction, this.momentsG);
		const bottomB = this.bottom(cube, direction, this.momentsB);
		const bottomW = this.bottom(cube, direction, this.weights);
		let max = 0;
		let cut = -1;
		let halfR = 0;
		let halfG = 0;
		let halfB = 0;
		let halfW = 0;
		for (let i = first; i < last; i++) {
			halfR = bottomR + this.top(cube, direction, i, this.momentsR);
			halfG = bottomG + this.top(cube, direction, i, this.momentsG);
			halfB = bottomB + this.top(cube, direction, i, this.momentsB);
			halfW = bottomW + this.top(cube, direction, i, this.weights);
			if (halfW === 0) continue;
			let tempNumerator = (halfR * halfR + halfG * halfG + halfB * halfB) * 1;
			let tempDenominator = halfW * 1;
			let temp = tempNumerator / tempDenominator;
			halfR = wholeR - halfR;
			halfG = wholeG - halfG;
			halfB = wholeB - halfB;
			halfW = wholeW - halfW;
			if (halfW === 0) continue;
			tempNumerator = (halfR * halfR + halfG * halfG + halfB * halfB) * 1;
			tempDenominator = halfW * 1;
			temp += tempNumerator / tempDenominator;
			if (temp > max) {
				max = temp;
				cut = i;
			}
		}
		return new MaximizeResult(cut, max);
	}
	volume(cube, moment) {
		return moment[this.getIndex(cube.r1, cube.g1, cube.b1)] - moment[this.getIndex(cube.r1, cube.g1, cube.b0)] - moment[this.getIndex(cube.r1, cube.g0, cube.b1)] + moment[this.getIndex(cube.r1, cube.g0, cube.b0)] - moment[this.getIndex(cube.r0, cube.g1, cube.b1)] + moment[this.getIndex(cube.r0, cube.g1, cube.b0)] + moment[this.getIndex(cube.r0, cube.g0, cube.b1)] - moment[this.getIndex(cube.r0, cube.g0, cube.b0)];
	}
	bottom(cube, direction, moment) {
		switch (direction) {
			case directions.RED: return -moment[this.getIndex(cube.r0, cube.g1, cube.b1)] + moment[this.getIndex(cube.r0, cube.g1, cube.b0)] + moment[this.getIndex(cube.r0, cube.g0, cube.b1)] - moment[this.getIndex(cube.r0, cube.g0, cube.b0)];
			case directions.GREEN: return -moment[this.getIndex(cube.r1, cube.g0, cube.b1)] + moment[this.getIndex(cube.r1, cube.g0, cube.b0)] + moment[this.getIndex(cube.r0, cube.g0, cube.b1)] - moment[this.getIndex(cube.r0, cube.g0, cube.b0)];
			case directions.BLUE: return -moment[this.getIndex(cube.r1, cube.g1, cube.b0)] + moment[this.getIndex(cube.r1, cube.g0, cube.b0)] + moment[this.getIndex(cube.r0, cube.g1, cube.b0)] - moment[this.getIndex(cube.r0, cube.g0, cube.b0)];
			default: throw new Error("unexpected direction $direction");
		}
	}
	top(cube, direction, position, moment) {
		switch (direction) {
			case directions.RED: return moment[this.getIndex(position, cube.g1, cube.b1)] - moment[this.getIndex(position, cube.g1, cube.b0)] - moment[this.getIndex(position, cube.g0, cube.b1)] + moment[this.getIndex(position, cube.g0, cube.b0)];
			case directions.GREEN: return moment[this.getIndex(cube.r1, position, cube.b1)] - moment[this.getIndex(cube.r1, position, cube.b0)] - moment[this.getIndex(cube.r0, position, cube.b1)] + moment[this.getIndex(cube.r0, position, cube.b0)];
			case directions.BLUE: return moment[this.getIndex(cube.r1, cube.g1, position)] - moment[this.getIndex(cube.r1, cube.g0, position)] - moment[this.getIndex(cube.r0, cube.g1, position)] + moment[this.getIndex(cube.r0, cube.g0, position)];
			default: throw new Error("unexpected direction $direction");
		}
	}
	getIndex(r, g, b) {
		return (r << 10) + (r << 6) + r + (g << INDEX_BITS) + g + b;
	}
};
var Box = class {
	constructor(r0 = 0, r1 = 0, g0 = 0, g1 = 0, b0 = 0, b1 = 0, vol = 0) {
		this.r0 = r0;
		this.r1 = r1;
		this.g0 = g0;
		this.g1 = g1;
		this.b0 = b0;
		this.b1 = b1;
		this.vol = vol;
	}
};
var CreateBoxesResult = class {
	constructor(requestedCount, resultCount) {
		this.requestedCount = requestedCount;
		this.resultCount = resultCount;
	}
};
var MaximizeResult = class {
	constructor(cutLocation, maximum) {
		this.cutLocation = cutLocation;
		this.maximum = maximum;
	}
};
// node_modules/@material/material-color-utilities/scheme/scheme.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/scheme/scheme_android.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/scheme/scheme_content.js
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/scheme/scheme_expressive.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/scheme/scheme_fidelity.js
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/scheme/scheme_fruit_salad.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/scheme/scheme_monochrome.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var SchemeMonochrome = class extends DynamicScheme {
	constructor(sourceColorHct, isDark, contrastLevel, specVersion = DynamicScheme.DEFAULT_SPEC_VERSION, platform = DynamicScheme.DEFAULT_PLATFORM) {
		super({
			sourceColorHct,
			variant: Variant.MONOCHROME,
			contrastLevel,
			isDark,
			platform,
			specVersion
		});
	}
};
// node_modules/@material/material-color-utilities/scheme/scheme_neutral.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var SchemeNeutral = class extends DynamicScheme {
	constructor(sourceColorHct, isDark, contrastLevel, specVersion = DynamicScheme.DEFAULT_SPEC_VERSION, platform = DynamicScheme.DEFAULT_PLATFORM) {
		super({
			sourceColorHct,
			variant: Variant.NEUTRAL,
			contrastLevel,
			isDark,
			platform,
			specVersion
		});
	}
};
// node_modules/@material/material-color-utilities/scheme/scheme_rainbow.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/scheme/scheme_tonal_spot.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var SchemeTonalSpot = class extends DynamicScheme {
	constructor(sourceColorHct, isDark, contrastLevel, specVersion = DynamicScheme.DEFAULT_SPEC_VERSION, platform = DynamicScheme.DEFAULT_PLATFORM) {
		super({
			sourceColorHct,
			variant: Variant.TONAL_SPOT,
			contrastLevel,
			isDark,
			platform,
			specVersion
		});
	}
};
// node_modules/@material/material-color-utilities/scheme/scheme_vibrant.js
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var SchemeVibrant = class extends DynamicScheme {
	constructor(sourceColorHct, isDark, contrastLevel, specVersion = DynamicScheme.DEFAULT_SPEC_VERSION, platform = DynamicScheme.DEFAULT_PLATFORM) {
		super({
			sourceColorHct,
			variant: Variant.VIBRANT,
			contrastLevel,
			isDark,
			platform,
			specVersion
		});
	}
};
// node_modules/@material/material-color-utilities/score/score.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var SCORE_OPTION_DEFAULTS = {
	desired: 4,
	fallbackColorARGB: 4282549748,
	filter: true
};
function compare(a, b) {
	if (a.score > b.score) return -1;
	else if (a.score < b.score) return 1;
	return 0;
}
var Score = class Score {
	constructor() {}
	static score(colorsToPopulation, options) {
		const { desired, fallbackColorARGB, filter } = {
			...SCORE_OPTION_DEFAULTS,
			...options
		};
		const colorsHct = [];
		const huePopulation = new Array(360).fill(0);
		let populationSum = 0;
		for (const [argb, population] of colorsToPopulation.entries()) {
			const hct = Hct.fromInt(argb);
			colorsHct.push(hct);
			const hue = Math.floor(hct.hue);
			huePopulation[hue] += population;
			populationSum += population;
		}
		const hueExcitedProportions = new Array(360).fill(0);
		for (let hue = 0; hue < 360; hue++) {
			const proportion = huePopulation[hue] / populationSum;
			for (let i = hue - 14; i < hue + 16; i++) {
				const neighborHue = sanitizeDegreesInt(i);
				hueExcitedProportions[neighborHue] += proportion;
			}
		}
		const scoredHct = new Array();
		for (const hct of colorsHct) {
			const proportion = hueExcitedProportions[sanitizeDegreesInt(Math.round(hct.hue))];
			if (filter && (hct.chroma < Score.CUTOFF_CHROMA || proportion <= Score.CUTOFF_EXCITED_PROPORTION)) continue;
			const proportionScore = proportion * 100 * Score.WEIGHT_PROPORTION;
			const chromaWeight = hct.chroma < Score.TARGET_CHROMA ? Score.WEIGHT_CHROMA_BELOW : Score.WEIGHT_CHROMA_ABOVE;
			const score = proportionScore + (hct.chroma - Score.TARGET_CHROMA) * chromaWeight;
			scoredHct.push({
				hct,
				score
			});
		}
		scoredHct.sort(compare);
		const chosenColors = [];
		for (let differenceDegrees$1 = 90; differenceDegrees$1 >= 15; differenceDegrees$1--) {
			chosenColors.length = 0;
			for (const { hct } of scoredHct) {
				if (!chosenColors.find((chosenHct) => {
					return differenceDegrees(hct.hue, chosenHct.hue) < differenceDegrees$1;
				})) chosenColors.push(hct);
				if (chosenColors.length >= desired) break;
			}
			if (chosenColors.length >= desired) break;
		}
		const colors = [];
		if (chosenColors.length === 0) colors.push(fallbackColorARGB);
		for (const chosenHct of chosenColors) colors.push(chosenHct.toInt());
		return colors;
	}
};
Score.TARGET_CHROMA = 48;
Score.WEIGHT_PROPORTION = .7;
Score.WEIGHT_CHROMA_ABOVE = .3;
Score.WEIGHT_CHROMA_BELOW = .1;
Score.CUTOFF_CHROMA = 5;
Score.CUTOFF_EXCITED_PROPORTION = .01;
// node_modules/@material/material-color-utilities/utils/string_utils.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function hexFromArgb(argb) {
	const r = redFromArgb(argb);
	const g = greenFromArgb(argb);
	const b = blueFromArgb(argb);
	const outParts = [
		r.toString(16),
		g.toString(16),
		b.toString(16)
	];
	for (const [i, part] of outParts.entries()) if (part.length === 1) outParts[i] = "0" + part;
	return "#" + outParts.join("");
}
function argbFromHex(hex) {
	hex = hex.replace("#", "");
	const isThree = hex.length === 3;
	const isSix = hex.length === 6;
	const isEight = hex.length === 8;
	if (!isThree && !isSix && !isEight) throw new Error("unexpected hex " + hex);
	let r = 0;
	let g = 0;
	let b = 0;
	if (isThree) {
		r = parseIntHex(hex.slice(0, 1).repeat(2));
		g = parseIntHex(hex.slice(1, 2).repeat(2));
		b = parseIntHex(hex.slice(2, 3).repeat(2));
	} else if (isSix) {
		r = parseIntHex(hex.slice(0, 2));
		g = parseIntHex(hex.slice(2, 4));
		b = parseIntHex(hex.slice(4, 6));
	} else if (isEight) {
		r = parseIntHex(hex.slice(2, 4));
		g = parseIntHex(hex.slice(4, 6));
		b = parseIntHex(hex.slice(6, 8));
	}
	return (255 << 24 | (r & 255) << 16 | (g & 255) << 8 | b & 255) >>> 0;
}
function parseIntHex(value) {
	return parseInt(value, 16);
}
// node_modules/@material/material-color-utilities/utils/image_utils.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/utils/theme_utils.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// node_modules/@material/material-color-utilities/index.js
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*      http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
// src/theme/shapes.ts
function blobPolygon(lobes, amplitude, points = 96) {
	const corners = [];
	for (let i = 0; i < points; i += 1) {
		const angle = i / points * Math.PI * 2;
		const radius = 50 * (1 - amplitude + amplitude * Math.cos(lobes * angle));
		corners.push(`${(50 + radius * Math.cos(angle)).toFixed(2)}% ${(50 + radius * Math.sin(angle)).toFixed(2)}%`);
	}
	return `polygon(${corners.join(",")})`;
}
var FINE_STEPS = 720;
var ARC_STEP = Math.PI / 60;
function around$1(distance) {
	return Array.from({ length: FINE_STEPS }, (_, i) => {
		const angle = i / FINE_STEPS * Math.PI * 2;
		const far = distance(angle);
		return [far * Math.cos(angle), far * Math.sin(angle)];
	});
}
var waves = (lobes, amplitude, turn = 0) => around$1((angle) => 1 - amplitude + amplitude * Math.cos(lobes * (angle - turn * Math.PI / 180)));
var leaning = (flat) => around$1((angle) => 1 / Math.hypot(Math.cos(angle + Math.PI / 4), Math.sin(angle + Math.PI / 4) / flat));
var SLIDES = 24;
function together$3(parts) {
	return around$1((angle) => {
		const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
		let far = 0;
		for (const [from, to] of parts) for (let i = 0; i <= (to ? SLIDES : 0); i += 1) {
			const at = i / SLIDES;
			const [x, y, radius] = to ? [
				from[0] + (to[0] - from[0]) * at - 50,
				from[1] + (to[1] - from[1]) * at - 50,
				from[2] + (to[2] - from[2]) * at
			] : [
				from[0] - 50,
				from[1] - 50,
				from[2]
			];
			const beside = x * uy - y * ux;
			if (Math.abs(beside) <= radius) far = Math.max(far, x * ux + y * uy + Math.sqrt(radius * radius - beside * beside));
		}
		return far;
	});
}
function sides(corners) {
	const n = corners.length;
	const lengths = corners.map(([x, y], i) => Math.hypot(corners[(i + 1) % n][0] - x, corners[(i + 1) % n][1] - y));
	const halves = corners.map(([x, y], i) => {
		const [before, after] = [corners[(i + n - 1) % n], corners[(i + 1) % n]];
		const cos = ((before[0] - x) * (after[0] - x) + (before[1] - y) * (after[1] - y)) / (lengths[(i + n - 1) % n] * lengths[i]);
		return Math.acos(Math.min(1, Math.max(-1, cos))) / 2;
	});
	const wanted = corners.map((corner, i) => (corner[2] ?? 0) / Math.tan(halves[i]));
	const fits = lengths.map((length, i) => Math.min(1, length / (wanted[i] + wanted[(i + 1) % n] || length)));
	return corners.flatMap(([x, y], i) => {
		const cut = wanted[i] * Math.min(fits[i], fits[(i + n - 1) % n]);
		if (cut === 0) return [[x, y]];
		const toward = (to, length) => [(to[0] - x) / length, (to[1] - y) / length];
		const [back, on] = [toward(corners[(i + n - 1) % n], lengths[(i + n - 1) % n]), toward(corners[(i + 1) % n], lengths[i])];
		const radius = cut * Math.tan(halves[i]);
		const middle = Math.hypot(back[0] + on[0], back[1] + on[1]);
		const reach = radius / Math.sin(halves[i]);
		const [cx, cy] = [x + (back[0] + on[0]) / middle * reach, y + (back[1] + on[1]) / middle * reach];
		const [sx, sy] = [x + back[0] * cut - cx, y + back[1] * cut - cy];
		const turn = (Math.PI - 2 * halves[i]) * Math.sign(back[1] * on[0] - back[0] * on[1]);
		const steps = Math.max(2, Math.ceil(Math.abs(turn) / ARC_STEP));
		return Array.from({ length: steps + 1 }, (_, k) => {
			const [cos, sin] = [Math.cos(turn * k / steps), Math.sin(turn * k / steps)];
			return [cx + sx * cos - sy * sin, cy + sx * sin + sy * cos];
		});
	});
}
var star = (teeth, deep, tip = 0, valley = 0) => sides(Array.from({ length: teeth * 2 }, (_, i) => {
	const [far, angle] = [i % 2 === 0 ? 50 : 50 * deep, i / teeth * Math.PI];
	return [
		far * Math.cos(angle),
		far * Math.sin(angle),
		i % 2 === 0 ? tip : valley
	];
}));
var even = (corners, radius) => sides(Array.from({ length: corners }, (_, i) => {
	const angle = (i / corners - .25) * Math.PI * 2;
	return [
		50 * Math.cos(angle),
		50 * Math.sin(angle),
		radius
	];
}));
var quarters = (corners) => [
	0,
	1,
	2,
	3
].flatMap((turns) => corners.map(([x, y]) => {
	let at = [x, y];
	for (let i = 0; i < turns; i += 1) at = [100 - at[1], at[0]];
	return at;
}));
var POINTS$1 = 96;
var SHARP = Math.PI / 9;
var CLOSE$1 = 1;
var STRAIGHT$1 = .06;
function filled(points) {
	const [xs, ys] = [points.map((point) => point[0]), points.map((point) => point[1])];
	const [left, right, top, bottom] = [
		Math.min(...xs),
		Math.max(...xs),
		Math.min(...ys),
		Math.max(...ys)
	];
	return points.map(([x, y]) => [(x - left) / (right - left) * 100, (y - top) / (bottom - top) * 100]);
}
function pinned(points, side) {
	const across = side % 2 === 0 ? 1 : 0;
	const outward = side < 2 ? 1 : -1;
	for (let i = 0; i < points.length; i += 1) {
		const [a, b] = [points[i], points[(i + 1) % points.length]];
		const [from, to] = [a[across] - 50, b[across] - 50];
		if (from * to > 0 || from === to) continue;
		const at = from / (from - to);
		const cut = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at];
		if ((cut[1 - across] - 50) * outward <= 0) continue;
		for (const near of [a, b]) if (Math.hypot(near[0] - cut[0], near[1] - cut[1]) < .05) return near;
		points.splice(i + 1, 0, cut);
		return cut;
	}
	throw new Error("An outline has to go round the middle");
}
var bends = (points) => points.map((point, i) => {
	const [before, after] = [points[(i + points.length - 1) % points.length], points[(i + 1) % points.length]];
	const [a, b] = [Math.atan2(point[1] - before[1], point[0] - before[0]), Math.atan2(after[1] - point[1], after[0] - point[0])];
	return Math.atan2(Math.sin(b - a), Math.cos(b - a));
});
function chosen(outline) {
	const points = filled(outline);
	const quarter = [
		0,
		1,
		2,
		3
	].map((side) => pinned(points, side));
	const start = points.indexOf(quarter[0]);
	const round = [...points.slice(start), ...points.slice(0, start)];
	const n = round.length;
	const bend = bends(round);
	const length = round.map(([x, y], i) => Math.hypot(round[(i + 1) % n][0] - x, round[(i + 1) % n][1] - y));
	const corner = bend.map((own, i) => {
		const near = [(i + n - 1) % n, i].map((side, k) => length[side] < CLOSE$1 ? bend[k === 0 ? side : (i + 1) % n] : 0);
		if (Math.abs(own) < Math.abs(near[0]) || Math.abs(own) <= Math.abs(near[1])) return false;
		return Math.max(...[0, ...near].map((other) => Math.abs(own + other))) > SHARP;
	});
	const curve = bend.map((own, i) => Math.abs(own) > SHARP / 2 ? 0 : 2 * Math.abs(own) / (length[i] + length[(i + n - 1) % n]));
	const pace = [0];
	for (let i = 0; i < n; i += 1) pace.push(pace[i] + length[i] * (STRAIGHT$1 + Math.sqrt((curve[i] + curve[(i + 1) % n]) / 2)));
	const picked = [];
	const pins = [...quarter.map((point) => round.indexOf(point)), n];
	for (let side = 0; side < 4; side += 1) {
		const [from, to] = [pins[side], pins[side + 1]];
		const share = POINTS$1 / 4 / (pace[to] - pace[from]);
		const marks = corner.flatMap((is, i) => is && i > from && i < to ? [{
			at: i,
			index: Math.round((pace[i] - pace[from]) * share)
		}] : []);
		marks.forEach((mark, i) => {
			mark.index = Math.max(mark.index, i === 0 ? 1 : marks[i - 1].index + 1);
		});
		marks.reverse().forEach((mark, i) => {
			mark.index = Math.min(mark.index, i === 0 ? POINTS$1 / 4 - 1 : marks[i - 1].index - 1);
		});
		const stops = [
			{
				at: from,
				index: 0
			},
			...marks.reverse(),
			{
				at: to,
				index: POINTS$1 / 4
			}
		];
		for (let k = 0; k + 1 < stops.length; k += 1) {
			const [a, b] = [stops[k], stops[k + 1]];
			let i = a.at;
			for (let index = a.index; index < b.index; index += 1) {
				const target = pace[a.at] + (pace[b.at] - pace[a.at]) * (index - a.index) / (b.index - a.index);
				while (i + 1 < b.at && pace[i + 1] <= target) i += 1;
				const [here, next] = [round[i], round[(i + 1) % n]];
				const along = (target - pace[i]) / (pace[i + 1] - pace[i]);
				picked.push([here[0] + (next[0] - here[0]) * along, here[1] + (next[1] - here[1]) * along]);
			}
		}
	}
	return filled(picked);
}
var written$6 = (points) => `polygon(${points.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")})`;
var DRAWN$2 = {
	"circle": () => blobPolygon(0, 0),
	"square": () => sides([
		[
			0,
			0,
			18
		],
		[
			100,
			0,
			18
		],
		[
			100,
			100,
			18
		],
		[
			0,
			100,
			18
		]
	]),
	"slanted": () => sides([
		[
			20,
			0,
			16
		],
		[
			100,
			0,
			16
		],
		[
			80,
			100,
			16
		],
		[
			0,
			100,
			16
		]
	]),
	"arch": () => sides([
		[
			0,
			0,
			50
		],
		[
			100,
			0,
			50
		],
		[
			100,
			100,
			14
		],
		[
			0,
			100,
			14
		]
	]),
	"semicircle": () => sides([
		[
			0,
			0,
			50
		],
		[
			100,
			0,
			50
		],
		[
			100,
			60,
			10
		],
		[
			0,
			60,
			10
		]
	]),
	"oval": () => leaning(.62),
	"pill": () => sides([
		[
			64,
			0,
			32
		],
		[
			100,
			36,
			32
		],
		[
			36,
			100,
			32
		],
		[
			0,
			64,
			32
		]
	]),
	"triangle": () => sides([
		[
			50,
			0,
			12
		],
		[
			100,
			88,
			12
		],
		[
			0,
			88,
			12
		]
	]),
	"arrow": () => sides([
		[
			50,
			0,
			9
		],
		[
			100,
			100,
			9
		],
		[
			50,
			76,
			14
		],
		[
			0,
			100,
			9
		]
	]),
	"fan": () => sides([
		[
			0,
			0,
			13
		],
		[
			100,
			0,
			87
		],
		[
			100,
			100,
			13
		],
		[
			0,
			100,
			13
		]
	]),
	"diamond": () => sides([
		[
			50,
			0,
			12
		],
		[
			100,
			50,
			12
		],
		[
			50,
			100,
			12
		],
		[
			0,
			50,
			12
		]
	]),
	"clamshell": () => together$3([
		[[
			50,
			92,
			10
		], [
			-2,
			40,
			19
		]],
		[[
			50,
			92,
			10
		], [
			22,
			22,
			19
		]],
		[[
			50,
			92,
			10
		], [
			50,
			15,
			19
		]],
		[[
			50,
			92,
			10
		], [
			78,
			22,
			19
		]],
		[[
			50,
			92,
			10
		], [
			102,
			40,
			19
		]]
	]),
	"pentagon": () => even(5, 10),
	"gem": () => sides([
		[
			24,
			0,
			7
		],
		[
			76,
			0,
			7
		],
		[
			100,
			34,
			7
		],
		[
			50,
			100,
			7
		],
		[
			0,
			34,
			7
		]
	]),
	"sunny": () => star(8, .8, 4, 8),
	"very-sunny": () => star(8, .62, 4, 4),
	"cookie-4": () => waves(4, .1, 45),
	"cookie-6": () => waves(6, .07),
	"cookie-7": () => waves(7, .06, -90),
	"cookie-9": () => waves(9, .055, -90),
	"cookie-12": () => blobPolygon(12, .05),
	"clover-4": () => blobPolygon(4, .13),
	"clover-8": () => around$1((angle) => .82 + .18 * Math.abs(Math.cos(4 * angle))),
	"burst": () => star(12, .74),
	"soft-burst": () => star(12, .74, 3, 3),
	"boom": () => star(16, .56),
	"soft-boom": () => star(16, .62, 2, 1),
	"flower": () => blobPolygon(8, .08),
	"puffy": () => together$3([
		[[
			20,
			68,
			20
		], [
			76,
			64,
			24
		]],
		[[
			32,
			42,
			20
		]],
		[[
			59,
			32,
			27
		]]
	]),
	"puffy-diamond": () => together$3([
		[[
			50,
			20,
			20
		]],
		[[
			80,
			50,
			20
		]],
		[[
			50,
			80,
			20
		]],
		[[
			20,
			50,
			20
		]],
		[[
			31,
			31,
			14
		]],
		[[
			69,
			31,
			14
		]],
		[[
			69,
			69,
			14
		]],
		[[
			31,
			69,
			14
		]]
	]),
	"ghostish": () => together$3([
		[[
			38,
			38,
			38
		], [
			62,
			38,
			38
		]],
		[[
			16.7,
			50,
			16.7
		], [
			16.7,
			83.3,
			16.7
		]],
		[[
			50,
			50,
			16.7
		], [
			50,
			83.3,
			16.7
		]],
		[[
			83.3,
			50,
			16.7
		], [
			83.3,
			83.3,
			16.7
		]]
	]),
	"pixel-circle": () => quarters([
		[65, 0],
		[65, 8],
		[80, 8],
		[80, 20],
		[92, 20],
		[92, 35],
		[100, 35]
	]),
	"pixel-triangle": () => sides([
		[40, 0],
		[60, 0],
		[60, 20],
		[70, 20],
		[70, 40],
		[80, 40],
		[80, 60],
		[90, 60],
		[90, 80],
		[100, 80],
		[100, 100],
		[0, 100],
		[0, 80],
		[10, 80],
		[10, 60],
		[20, 60],
		[20, 40],
		[30, 40],
		[30, 20],
		[40, 20]
	]),
	"bun": () => together$3([[[
		27,
		27,
		27
	], [
		73,
		27,
		27
	]], [[
		27,
		73,
		27
	], [
		73,
		73,
		27
	]]]),
	"heart": () => together$3([[[
		27,
		27,
		27
	], [
		50,
		88,
		8
	]], [[
		73,
		27,
		27
	], [
		50,
		88,
		8
	]]])
};
var SHAPE_NAMES = Object.freeze(Object.keys(DRAWN$2));
var texts = /* @__PURE__ */ new Map();
function shapeText(name) {
	let text = texts.get(name);
	if (text === void 0) {
		const drawn = DRAWN$2[name]();
		text = typeof drawn === "string" ? drawn : written$6(chosen(drawn));
		texts.set(name, text);
	}
	return text;
}
var SHAPE_TOKENS = Object.freeze({
	get "--shape-circle"() {
		return shapeText("circle");
	},
	get "--shape-cookie"() {
		return shapeText("cookie-12");
	},
	get "--shape-clover"() {
		return shapeText("clover-4");
	},
	get "--shape-flower"() {
		return shapeText("flower");
	}
});
// src/theme/engine.ts
var COLOR_ROLES = [
	"primary",
	"on-primary",
	"primary-container",
	"on-primary-container",
	"secondary",
	"on-secondary",
	"secondary-container",
	"on-secondary-container",
	"tertiary",
	"on-tertiary",
	"tertiary-container",
	"on-tertiary-container",
	"error",
	"on-error",
	"error-container",
	"on-error-container",
	"surface",
	"surface-dim",
	"surface-bright",
	"surface-container-lowest",
	"surface-container-low",
	"surface-container",
	"surface-container-high",
	"surface-container-highest",
	"on-surface",
	"on-surface-variant",
	"outline",
	"outline-variant",
	"inverse-surface",
	"inverse-on-surface",
	"inverse-primary"
];
var EXTRA_ROLES = ["scrim", "shadow"];
var toCamelCase = (role) => role.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
function isValidSeed(text) {
	return /^#[0-9a-fA-F]{6}$/.test(text);
}
function resolveMode(preference, systemPrefersDark) {
	if (preference === "auto" || preference === "sun") return systemPrefersDark ? "dark" : "light";
	return preference;
}
var SCHEMES$1 = {
	monochrome: SchemeMonochrome,
	neutral: SchemeNeutral,
	tonalSpot: SchemeTonalSpot,
	vibrant: SchemeVibrant
};
function colorTokens(seed, mode, contrast, schemeName = "tonalSpot") {
	const scheme = new SCHEMES$1[schemeName](Hct.fromInt(argbFromHex(seed)), mode === "dark", contrast);
	const tokens = {};
	for (const role of [...COLOR_ROLES, ...EXTRA_ROLES]) {
		const argb = scheme[toCamelCase(role)];
		tokens[`--c-${role}`] = hexFromArgb(argb).toLowerCase();
	}
	return tokens;
}
var WARN_ROLES = Object.freeze([
	"warn",
	"on-warn",
	"warn-container",
	"on-warn-container"
]);
var WARN_AMBER = "#f4a300";
var WARN_HUE = {
	min: 70,
	max: 95
};
function warnRoles(seed, mode, contrast) {
	const amber = Hct.fromInt(Blend.harmonize(argbFromHex(WARN_AMBER), argbFromHex(seed)));
	const hue = Math.min(WARN_HUE.max, Math.max(WARN_HUE.min, amber.hue));
	const scheme = new DynamicScheme({
		sourceColorHct: Hct.fromInt(argbFromHex(seed)),
		variant: Variant.TONAL_SPOT,
		contrastLevel: contrast,
		isDark: mode === "dark",
		errorPalette: TonalPalette.fromHueAndChroma(hue, amber.chroma)
	});
	const colours = [
		scheme.error,
		scheme.onError,
		scheme.errorContainer,
		scheme.onErrorContainer
	];
	return Object.fromEntries(WARN_ROLES.map((role, index) => [`--c-${role}`, hexFromArgb(colours[index]).toLowerCase()]));
}
var BESIDE_RED = {
	pink: 345,
	middle: 30,
	peach: 62
};
function besideRed(seed) {
	const { hue, chroma, tone } = Hct.fromInt(argbFromHex(seed));
	const { pink, middle, peach } = BESIDE_RED;
	if (hue >= peach && hue <= pink) return seed;
	return hexFromArgb(Hct.from(hue >= middle && hue < peach ? peach : pink, chroma, tone).toInt()).toLowerCase();
}
function isNearAmber(seed) {
	const { hue } = Hct.fromInt(argbFromHex(seed));
	return hue >= BESIDE_RED.middle && hue < WARN_HUE.max + 10;
}
function asStrong(seed, mode) {
	const { hue, chroma } = Hct.fromInt(argbFromHex(seed));
	return hexFromArgb(Hct.from(hue, chroma, mode === "light" ? 40 : 80).toInt()).toLowerCase();
}
[...WARN_ROLES.map((role) => `--c-${role}`)];
// src/theme/rustig-expressive.ts
var rustigExpressive = {
	id: "rustig-expressive",
	name: "Rustig Expressive",
	color: {
		variant: "tonalSpot",
		contrast: 0,
		defaultSeed: "#3b6939",
		presets: [
			{
				id: "forest",
				seed: "#3b6939"
			},
			{
				id: "blue",
				seed: "#3a5ba9"
			},
			{
				id: "purple",
				seed: "#6750a4"
			},
			{
				id: "terracotta",
				seed: "#a6422a"
			},
			{
				id: "raspberry",
				seed: "#a03b6c"
			}
		]
	},
	system: {
		"shape-xs": "4px",
		"shape-sm": "8px",
		"shape-md": "12px",
		"shape-lg": "16px",
		"shape-xl": "20px",
		"shape-2xl": "28px",
		"shape-full": "999px",
		"font-family": "\"Google Sans Flex Variable\", \"Google Sans Flex\", system-ui, \"Segoe UI\", sans-serif",
		"weight-regular": "400",
		"weight-medium": "500",
		"weight-strong": "600",
		"type-hero-size": "104px",
		"type-hero-line": ".92",
		"type-greeting-size": "44px",
		"type-greeting-line": "1.05",
		"type-value-size": "32px",
		"type-value-line": "1.1",
		"type-title-size": "22px",
		"type-title-line": "1.25",
		"type-body-l-size": "16px",
		"type-body-l-line": "1.45",
		"type-label-l-size": "15px",
		"type-label-l-line": "1.25",
		"type-label-m-size": "14px",
		"type-label-m-line": "1.3",
		"type-body-s-size": "13px",
		"type-body-s-line": "1.35",
		"type-label-s-size": "12px",
		"type-label-s-line": "1.3",
		"tracking-display": "-.02em",
		"space-2": "2px",
		"space-4": "4px",
		"space-6": "6px",
		"space-8": "8px",
		"space-10": "10px",
		"space-12": "12px",
		"space-14": "14px",
		"space-16": "16px",
		"space-20": "20px",
		"space-24": "24px",
		"space-32": "32px",
		"space-40": "40px",
		"motion-spatial": "500ms cubic-bezier(.38,1.21,.22,1)",
		"motion-effects": "200ms cubic-bezier(.34,.8,.34,1)",
		"press-scale": ".97",
		"easing-spatial": "cubic-bezier(.38,1.21,.22,1)",
		"duration-spatial": "500ms",
		"easing-pulse": "ease-in-out",
		"motion-wave": "1.8s",
		"motion-banner-wave": "1.2s",
		"motion-loader": "2.4s",
		"motion-pulse": "1.4s",
		"motion-spin": "1.2s",
		"motion-drift": "60s",
		"motion-arrive": "1.6s",
		"motion-live": "1.2s cubic-bezier(.4,0,.2,1)",
		"living-turn": "2.4s",
		"living-roll": "1.8s",
		"living-pulse": "1.6s",
		"living-fall": "1.4s",
		"living-dim": ".4",
		"state-hover": "8%",
		"state-pressed": "10%",
		"state-dragged": "16%",
		"state-disabled-content": ".38",
		"state-disabled-container": "12%",
		"state-stale": ".62",
		"focus-width": "3px",
		"focus-offset": "3px",
		"focus-color": "var(--c-primary)",
		"target-min": "48px",
		"icon-xs": "16px",
		"icon-s": "18px",
		"icon-m": "20px",
		"icon-l": "24px",
		"ramp-hue": "linear-gradient(to right, hsl(0 85% 60%), hsl(60 85% 55%), hsl(120 70% 50%), hsl(180 75% 50%), hsl(240 85% 65%), hsl(300 80% 60%), hsl(360 85% 60%))",
		"ramp-temperature": "linear-gradient(to right, #ffb46b, #ffe2c2, #f4f7ff, #cfe2ff)",
		"ramp-swatch": "conic-gradient(hsl(0 80% 60%), hsl(60 80% 55%), hsl(120 65% 50%), hsl(180 70% 50%), hsl(240 80% 65%), hsl(300 75% 60%), hsl(360 80% 60%))",
		"shadow-overlay": "0 12px 40px color-mix(in srgb, var(--c-shadow) 22%, transparent)",
		"scrim": "color-mix(in srgb, var(--c-scrim) 36%, transparent)",
		"layer-sheet-scrim": "60",
		"layer-sheet": "61",
		"layer-snackbar": "80",
		"layer-dialog-scrim": "89",
		"layer-dialog": "90",
		"layer-menu": "30",
		"layer-edit-bar": "20",
		"layer-drag": "70",
		"layer-nav-bar": "35",
		"layer-dimmer": "71",
		"layer-rest": "100",
		"layer-pointer": "40",
		"layer-wall-message": "85",
		"layer-wall-camera": "86",
		"layer-tile-resize": "3",
		"layer-camera-fullscreen": "85",
		"rest-unit": "min(100vw / 1280, 100dvh / 800)",
		"rest-unit-portrait": "min(100vw / 800, 100dvh / 1280)",
		"rest-pad-x": "64",
		"rest-pad-top": "56",
		"rest-pad-bottom": "48",
		"rest-gap": "16",
		"rest-clock": "272",
		"rest-clock-portrait": "254",
		"rest-clock-line": ".84",
		"rest-clock-inset": "-10",
		"rest-tracking": "-.045em",
		"rest-date": "34",
		"rest-temp": "52",
		"rest-label": "21",
		"rest-icon": "36",
		"rest-pill": "60",
		"rest-pill-text": "23",
		"rest-number": "148",
		"rest-number-line": ".82",
		"rest-unit-text": "64",
		"rest-line": "26",
		"rest-line-width": "190",
		"rest-stat": "40",
		"rest-stat-width": "230",
		"rest-wave-height": "44",
		"rest-wave-stroke": "14px",
		"rest-night-clock": "200",
		"rest-night-text": "26",
		"rest-night-width": "600",
		"rest-shift": "4px",
		"rest-night-shift-x": "12vw",
		"rest-night-shift-y": "20dvh",
		"font-family-safe": "var(--font-family)",
		"font-display": "initial",
		"font-family-control": "initial",
		"shape-icon-off": "var(--shape-circle)",
		"shape-icon-on": "var(--shape-cookie)",
		"shape-icon-still": "var(--shape-circle)",
		"box-state-size": "max(12px, var(--type-body-s-size))",
		"box-state-small-size": "max(12px, var(--type-label-s-size))",
		"box-state-line": "1.35",
		"box-state-weight": "var(--weight-medium)",
		"box-state-icon": "max(16px, var(--icon-xs))",
		"box-state-bleed": "2px",
		"box-state-face": "var(--tile-wide-face-basis)",
		"box-state-value": "var(--tile-value-small)",
		"layer-box-inside": "0",
		"layer-box-hit": "1",
		"layer-box-controls": "2",
		"layer-box-top": "3",
		"layer-page-backdrop": "-1",
		"layer-code-line": "-1",
		"layer-popup-scrim": "50",
		"layer-popup": "51",
		"layer-swipe-tip": "36",
		"frame-bg": "#000000",
		"frame-fg": "#ffffff",
		"frame-fg-dark": "#1a1c19",
		"frame-shade": "#000000",
		"frame-glow": "#ffffff",
		"frame-glow-most": ".2",
		"frame-shade-fade": ".65",
		"frame-shade-fade-least": "220",
		"frame-shade-fade-most": "400",
		"frame-shade-wide": "2",
		"frame-inside": "24",
		"frame-beside": "8",
		"frame-clock-scale": ".3",
		"frame-number-scale": ".36",
		"frame-text": "24",
		"frame-name": "19",
		"frame-attention-width": "440",
		"frame-crossfade": "1200ms linear",
		"frame-letters-turn": "1200ms cubic-bezier(.85, 0, .15, 1)",
		"frame-alarm-veil": ".88",
		"layer-float-menu": "62",
		"page-tile-gap": "12px",
		"page-tile-pad": "14px",
		"page-tile-icon-box": "44px",
		"page-slider-height": "24px",
		"page-row-min": "112px",
		"page-side": "12px",
		"page-time-size": "28px",
		"page-time-line": "1",
		"pages-side": "480px",
		"page-dots-height": "24px",
		"page-dot-size": "8px",
		"page-dot-here": "20px",
		"pages-mini-min": "320px",
		"pages-mini-radius": "24px",
		"corner-button-size": "56px",
		"corner-button-gap": "16px",
		"corner-button-bg": "#23261f",
		"corner-button-fg": "#ffffff",
		"corner-button-ring": "#ffffff",
		"corner-button-ring-width": "2px",
		"corner-button-icon-size": "24px",
		"corner-menu-width": "280px",
		"corner-menu-text-size": "16px",
		"corner-menu-small-size": "14px",
		"corner-menu-line": "1.4",
		"corner-menu-unlisted": ".62",
		"corner-menu-title": "#a1d39a",
		"corner-menu-current-bg": "#3b4b38",
		"corner-menu-current-fg": "#d5e8ce",
		"corner-menu-current-round": "12px",
		"full-alarm-bar-bg": "#93000a",
		"full-alarm-bar-fg": "#ffdad6",
		"full-alarm-ring": "#de3730",
		"full-alarm-ring-width": "6px",
		"full-alarm-dot": "#ff897d",
		"full-alarm-dot-size": "16px",
		"full-alarm-text-size": "15px",
		"full-alarm-small-size": "14px",
		"full-alarm-line": "1.3",
		"full-alarm-icon-size": "24px",
		"full-alarm-sign-size": "40px",
		"point-at-outline": "2px dashed var(--c-tertiary)",
		"point-at-bg": "var(--c-tertiary)",
		"point-at-fg": "var(--c-on-tertiary)",
		"code-font-size": "14px",
		"code-font-size-touch": "16px",
		"code-line-height": "20px",
		"code-line-height-touch": "24px",
		"code-bg": "var(--c-surface-container-lowest)",
		"code-fg": "var(--c-on-surface)",
		"code-number-fg": "var(--c-on-surface-variant)",
		"code-word": "var(--c-primary)",
		"code-text": "var(--c-tertiary)",
		"code-comment": "var(--c-on-surface-variant)",
		"code-name": "var(--c-secondary)",
		"code-mark-bg": "var(--c-error-container)",
		"code-line-bg": "color-mix(in srgb, var(--c-primary) 10%, transparent)",
		"code-wrong": "var(--c-error)",
		"workbench-split": "minmax(0, 1fr) minmax(360px, 44%)"
	},
	density: {
		comfortable: {
			"density-tile-height": "112px",
			"density-tile-pad": "14px",
			"density-tile-gap": "10px",
			"density-section-gap": "16px",
			"density-section-pad": "20px",
			"density-title-gap": "16px",
			"density-icon-box": "40px",
			"density-slider-height": "28px",
			"density-flow-height": "56px",
			"density-greeting-size": "44px",
			"density-hero-size": "104px",
			"density-hero-title-size": "22px",
			"density-section-title-size": "22px",
			"density-page-pad": "24px",
			"density-stat-pad": "14px 16px"
		},
		compact: {
			"density-tile-height": "56px",
			"density-tile-pad": "10px 12px",
			"density-tile-gap": "8px",
			"density-section-gap": "12px",
			"density-section-pad": "16px",
			"density-title-gap": "12px",
			"density-icon-box": "36px",
			"density-slider-height": "20px",
			"density-flow-height": "48px",
			"density-greeting-size": "44px",
			"density-hero-size": "104px",
			"density-hero-title-size": "22px",
			"density-section-title-size": "22px",
			"density-page-pad": "24px",
			"density-stat-pad": "14px 16px"
		},
		phone: {
			"density-tile-height": "60px",
			"density-tile-pad": "10px 12px",
			"density-tile-gap": "8px",
			"density-section-gap": "12px",
			"density-section-pad": "14px",
			"density-title-gap": "10px",
			"density-icon-box": "36px",
			"density-slider-height": "20px",
			"density-flow-height": "48px",
			"density-greeting-size": "26px",
			"density-hero-size": "56px",
			"density-hero-title-size": "16px",
			"density-section-title-size": "18px",
			"density-page-pad": "12px",
			"density-stat-pad": "8px"
		}
	},
	components: {
		"page-bg": "var(--c-surface-container)",
		"page-fg": "var(--c-on-surface)",
		"page-max-width": "1560px",
		"page-wide-max-width": "1800px",
		"page-pad": "var(--density-page-pad)",
		"rail-width": "96px",
		"rail-item-fg": "var(--c-on-surface-variant)",
		"rail-item-active-fg": "var(--c-on-surface)",
		"rail-indicator-width": "56px",
		"rail-indicator-height": "32px",
		"rail-indicator-radius": "var(--shape-full)",
		"rail-indicator-bg": "var(--c-secondary-container)",
		"rail-indicator-fg": "var(--c-on-secondary-container)",
		"rail-item-min-width": "80px",
		"rail-item-height": "56px",
		"nav-bar-height": "72px",
		"nav-bar-bg": "var(--c-surface-container-high)",
		"nav-bar-item-min": "64px",
		"nav-bar-item-max": "120px",
		"header-eyebrow-fg": "var(--c-on-surface-variant)",
		"header-title-size": "var(--density-greeting-size)",
		"chip-height": "36px",
		"chip-radius": "var(--shape-full)",
		"chip-bg": "var(--c-surface)",
		"chip-fg": "var(--c-on-surface)",
		"chip-alert-bg": "var(--c-error-container)",
		"chip-alert-fg": "var(--c-on-error-container)",
		"section-bg": "var(--c-surface)",
		"section-fg": "var(--c-on-surface)",
		"section-radius": "var(--shape-2xl)",
		"section-pad": "var(--density-section-pad)",
		"section-gap": "var(--density-section-gap)",
		"section-title-gap": "var(--density-title-gap)",
		"section-title-size": "var(--density-section-title-size)",
		"section-count-fg": "var(--c-on-surface-variant)",
		"section-hero-bg": "var(--c-primary-container)",
		"section-hero-fg": "var(--c-on-primary-container)",
		"section-frameless-pad": "4px 0",
		"tile-bg": "var(--c-surface-container-high)",
		"tile-fg": "var(--c-on-surface)",
		"tile-state-fg": "var(--c-on-surface-variant)",
		"tile-on-bg": "var(--c-primary-container)",
		"tile-on-fg": "var(--c-on-primary-container)",
		"tile-alert-bg": "var(--c-error-container)",
		"tile-alert-fg": "var(--c-on-error-container)",
		"tile-warn-bg": "var(--c-warn-container)",
		"tile-warn-fg": "var(--c-on-warn-container)",
		"tile-radius": "var(--shape-xl)",
		"tile-radius-pressed": "14px",
		"tile-height": "var(--density-tile-height)",
		"tile-pad": "var(--density-tile-pad)",
		"tile-gap": "var(--density-tile-gap)",
		"tile-icon-box": "var(--density-icon-box)",
		"tile-icon-bg": "var(--c-surface)",
		"tile-icon-fg": "var(--c-on-surface-variant)",
		"tile-icon-on-bg": "var(--c-primary)",
		"tile-icon-on-fg": "var(--c-on-primary)",
		"tile-icon-alert-bg": "var(--c-error)",
		"tile-icon-alert-fg": "var(--c-on-error)",
		"tile-icon-warn-bg": "var(--c-warn)",
		"tile-icon-warn-fg": "var(--c-on-warn)",
		"tile-cell-bg": "var(--c-surface)",
		"tile-cell-radius": "var(--shape-md)",
		"tile-value-small": "20px",
		"tile-cell-warn-bg": "var(--c-warn-container)",
		"tile-cell-warn-fg": "var(--c-on-warn-container)",
		"tile-badge-fg": "var(--c-error)",
		"tile-more-size": "36px",
		"tile-more-room": "48px",
		"tile-unavailable-bg": "color-mix(in srgb, var(--c-on-surface) 5%, transparent)",
		"tile-unavailable-ring": "2px",
		"tile-unavailable-opacity": ".6",
		"tile-wide-face-basis": "52%",
		"tile-frameless-bg": "var(--section-bg)",
		"tile-frameless-inner-bg": "var(--page-bg)",
		"section-outline": "transparent",
		"section-outline-width": "0px",
		"tile-outline": "transparent",
		"tile-outline-width": "0px",
		"tile-on-slider-fill": "var(--slider-fill)",
		"tile-on-slider-track": "var(--slider-track)",
		"slider-height": "var(--density-slider-height)",
		"slider-radius": "var(--shape-md)",
		"slider-radius-inner": "var(--shape-xs)",
		"slider-fill": "var(--c-primary)",
		"slider-track": "color-mix(in srgb, var(--c-primary) 24%, transparent)",
		"slider-off-fill": "var(--c-on-surface-variant)",
		"slider-off-track": "color-mix(in srgb, var(--c-on-surface-variant) 22%, transparent)",
		"slider-handle-width": "4px",
		"slider-handle-width-dragging": "2px",
		"slider-handle-overshoot": "5px",
		"slider-gap": "7px",
		"slider-off-opacity": ".55",
		"slider-ramp-handle-width": "8px",
		"slider-ramp-ring": "3px",
		"slider-grip-scale": "1.2",
		"control-height": "40px",
		"control-bg": "color-mix(in srgb, currentColor 10%, transparent)",
		"control-hover": "16%",
		"control-radius": "var(--shape-full)",
		"control-radius-pressed": "var(--shape-md)",
		"control-gap": "var(--space-4)",
		"control-main-bg": "var(--c-primary)",
		"control-main-fg": "var(--c-on-primary)",
		"control-fill": "color-mix(in srgb, currentColor 26%, transparent)",
		"control-step-width": "56px",
		"control-value-size": "24px",
		"control-large-height": "60px",
		"control-large-radius": "var(--shape-xl)",
		"control-large-value-size": "64px",
		"control-unit-size": ".6em",
		"hold-step": "200ms",
		"kiosk-step": "1000ms",
		"kiosk-hold-fill": "color-mix(in srgb, currentColor 26%, transparent)",
		"control-large-width": "76px",
		"control-held-width": "168px",
		"top-window-height": "190px",
		"top-window-bg": "linear-gradient(var(--c-tertiary-container), var(--c-surface-container-high))",
		"top-cloth-bg": "var(--c-secondary-container)",
		"top-cloth-line": "color-mix(in srgb, var(--c-secondary-container), var(--c-secondary) 14%)",
		"top-slat": "14px",
		"top-roll": "12px",
		"top-bunch": "30px",
		"top-frame": "color-mix(in srgb, var(--c-surface) 70%, transparent)",
		"top-art-height": "150px",
		"top-art-bg": "linear-gradient(135deg, var(--c-primary-container), var(--c-tertiary-container))",
		"top-art-icon": "64px",
		"top-icon-box": "88px",
		"top-icon": "44px",
		"room-card-min": "280px",
		"room-card-height": "116px",
		"dimmer-height": "236px",
		"dimmer-grow": "4px",
		"dimmer-radius": "var(--shape-2xl)",
		"dimmer-bg": "color-mix(in srgb, var(--c-primary) 24%, var(--c-surface-container-low))",
		"dimmer-fg": "var(--c-on-surface)",
		"dimmer-fill": "var(--c-primary)",
		"dimmer-fill-fg": "var(--c-on-primary)",
		"dimmer-scrim": "color-mix(in srgb, var(--c-scrim) 18%, transparent)",
		"hero-number-size": "var(--density-hero-size)",
		"hero-narrow-number-size": "56px",
		"hero-title-size": "var(--density-hero-title-size)",
		"hero-stat-pad": "var(--density-stat-pad)",
		"hero-stat-bg": "color-mix(in srgb, currentColor 8%, transparent)",
		"hero-stat-radius": "var(--shape-lg)",
		"hero-stat-hover": "14%",
		"hero-stat-word": "100px",
		"hero-wave-height": "20px",
		"hero-wave-stroke": "6px",
		"hero-wave-fg": "var(--c-primary)",
		"hero-wave-track": "color-mix(in srgb, var(--c-primary) 24%, transparent)",
		"hero-wave-length": "28px",
		"hero-wave-amplitude": "3.2px",
		"hero-wave-gap": "12px",
		"hero-wave-scale": "1",
		"chart-height": "112px",
		"chart-gap": "var(--space-20)",
		"chart-line": "var(--c-primary)",
		"chart-line-2": "var(--c-tertiary)",
		"chart-line-width": "3px",
		"chart-line-3": "var(--c-on-surface-variant)",
		"chart-line-4": "var(--c-secondary)",
		"chart-line-dash-2": "8 5",
		"chart-line-dash-3": "2 4",
		"chart-line-dash-4": "12 4 2 4",
		"chart-area": "color-mix(in srgb, var(--c-primary) 20%, transparent)",
		"chart-baseline": "color-mix(in srgb, currentColor 18%, transparent)",
		"chart-label-fg": "color-mix(in srgb, currentColor 72%, transparent)",
		"chart-now-size": "12px",
		"chart-now-ring": "3px",
		"chart-window-height": "150px",
		"chart-cursor": "color-mix(in srgb, currentColor 34%, transparent)",
		"chart-cursor-width": "2px",
		"chart-tip-bg": "var(--c-inverse-surface)",
		"chart-tip-fg": "var(--c-inverse-on-surface)",
		"chart-tip-radius": "var(--shape-full)",
		"chart-band-height": "12px",
		"chart-band-on": "var(--c-primary)",
		"chart-band-track": "color-mix(in srgb, currentColor 10%, transparent)",
		"chart-tile-share": "55%",
		"chart-tile-area": "color-mix(in srgb, currentColor 18%, transparent)",
		"hero-chart-line": "var(--chart-line)",
		"hero-chart-line-2": "var(--chart-line-2)",
		"hero-chart-area": "var(--chart-area)",
		"hero-chart-band": "color-mix(in srgb, currentColor 55%, transparent)",
		"section-menu-bg": "var(--c-surface-container)",
		"section-menu-fg": "var(--c-on-surface)",
		"section-menu-radius": "var(--shape-lg)",
		"section-menu-width": "336px",
		"section-menu-item-height": "48px",
		"section-dot-size": "20px",
		"section-menu-divider": "1px",
		"section-menu-trigger-fg": "var(--c-on-surface-variant)",
		"section-title-icon-fg": "currentColor",
		"section-own-title-icon-fg": "var(--c-primary)",
		"tank-fill": "var(--c-tertiary)",
		"tank-track": "color-mix(in srgb, var(--c-tertiary) 22%, transparent)",
		"tank-warn-fill": "var(--tile-warn-fg)",
		"tank-warn-track": "color-mix(in srgb, var(--tile-warn-fg) 22%, transparent)",
		"tank-alert-fill": "var(--tile-alert-fg)",
		"tank-alert-track": "color-mix(in srgb, var(--tile-alert-fg) 22%, transparent)",
		"tank-bar-height": "20px",
		"tank-compact-fill": "var(--c-tertiary-container)",
		"flow-height": "var(--density-flow-height)",
		"flow-radius": "var(--shape-full)",
		"flow-radius-pressed": "var(--shape-lg)",
		"flow-bg": "var(--c-secondary-container)",
		"flow-fg": "var(--c-on-secondary-container)",
		"flow-press-scale": ".96",
		"button-height": "48px",
		"button-radius": "var(--shape-full)",
		"button-radius-pressed": "var(--shape-lg)",
		"button-filled-bg": "var(--c-primary)",
		"button-filled-fg": "var(--c-on-primary)",
		"button-tonal-bg": "var(--c-secondary-container)",
		"button-tonal-fg": "var(--c-on-secondary-container)",
		"button-text-fg": "var(--c-primary)",
		"button-danger-fg": "var(--c-error)",
		"icon-button-size": "40px",
		"button-small-height": "40px",
		"field-height": "56px",
		"field-radius": "var(--shape-lg)",
		"field-bg": "var(--c-surface-container-high)",
		"field-fg": "var(--c-on-surface)",
		"field-label-fg": "var(--c-on-surface-variant)",
		"field-focus": "var(--c-primary)",
		"field-error": "var(--c-error)",
		"field-outline-width": "2px",
		"switch-width": "52px",
		"switch-height": "32px",
		"switch-off-bg": "var(--c-surface-container-highest)",
		"switch-off-outline": "var(--c-outline)",
		"switch-off-thumb": "var(--c-outline)",
		"switch-on-bg": "var(--c-primary)",
		"switch-on-thumb": "var(--c-on-primary)",
		"switch-outline-width": "2px",
		"switch-thumb-off": "16px",
		"switch-thumb-on": "24px",
		"switch-thumb-pressed": "28px",
		"choice-height": "48px",
		"choice-bg": "var(--c-surface-container-high)",
		"choice-fg": "var(--c-on-surface-variant)",
		"choice-on-bg": "var(--c-secondary-container)",
		"choice-on-fg": "var(--c-on-secondary-container)",
		"choice-radius": "var(--shape-sm)",
		"choice-radius-on": "var(--shape-full)",
		"swatch-size": "34px",
		"swatch-size-chosen": "46px",
		"radio-height": "48px",
		"look-card-bg": "var(--c-surface-container-high)",
		"look-card-fg": "var(--c-on-surface)",
		"look-card-note-fg": "var(--c-on-surface-variant)",
		"look-card-radius": "var(--shape-xl)",
		"look-card-pad": "var(--space-6)",
		"look-card-ring": "3px",
		"look-picker-min": "140px",
		"look-preview-height": "84px",
		"look-preview-radius": "var(--shape-lg)",
		"look-preview-mark": "40%",
		"share-code-font": "ui-monospace, \"SF Mono\", Consolas, monospace",
		"sheet-width": "420px",
		"sheet-wide-width": "560px",
		"sheet-margin": "var(--space-16)",
		"sheet-radius": "var(--shape-2xl)",
		"sheet-bg": "var(--c-surface)",
		"sheet-fg": "var(--c-on-surface)",
		"sheet-row-bg": "var(--c-surface-container-high)",
		"sheet-row-radius": "var(--shape-xl)",
		"sheet-cell-radius": "var(--shape-lg)",
		"sheet-phone-height": "88dvh",
		"sheet-wide-phone-height": "55dvh",
		"sheet-grab-width": "36px",
		"sheet-grab-height": "4px",
		"sheet-grab-fg": "var(--c-outline-variant)",
		"sheet-icon-box": "44px",
		"sheet-row-height": "56px",
		"sheet-summary-height": "40px",
		"sheet-slider-height": "28px",
		"dialog-bg": "var(--c-surface-container-high)",
		"dialog-radius": "var(--shape-2xl)",
		"dialog-width": "400px",
		"dialog-enter-scale": ".94",
		"banner-bg": "var(--c-error-container)",
		"banner-fg": "var(--c-on-error-container)",
		"banner-radius": "var(--shape-xl)",
		"banner-ok-bg": "var(--c-primary-container)",
		"banner-ok-fg": "var(--c-on-primary-container)",
		"snackbar-bg": "var(--c-inverse-surface)",
		"snackbar-fg": "var(--c-inverse-on-surface)",
		"snackbar-action": "var(--c-inverse-primary)",
		"snackbar-radius": "var(--shape-lg)",
		"snackbar-max-width": "560px",
		"wall-message-bg": "var(--c-surface-container-high)",
		"wall-message-fg": "var(--c-on-surface)",
		"wall-message-muted": "var(--c-on-surface-variant)",
		"wall-message-icon-bg": "var(--c-primary-container)",
		"wall-message-icon-fg": "var(--c-on-primary-container)",
		"wall-message-icon-box": "44px",
		"wall-message-width": "560px",
		"wall-message-rest-width": "720px",
		"wall-message-radius": "var(--shape-2xl)",
		"wall-message-text-size": "26px",
		"wall-message-text-line": "1.25",
		"wall-message-lines": "4",
		"wall-camera-width": "1020px",
		"wall-camera-picture-max-height": "62dvh",
		"wall-camera-bar-height": "6px",
		"wall-camera-bar-bg": "var(--c-surface-container-highest)",
		"wall-camera-bar-fg": "var(--c-primary)",
		"wall-camera-night-brightness": "0.55",
		"wall-camera-bar-motion": "1s linear",
		"banner-text-min": "260px",
		"banner-wave-width": "96px",
		"banner-wave-height": "12px",
		"banner-wave-length": "24px",
		"banner-wave-stroke": "4px",
		"banner-wave-amplitude": "3px",
		"note-bg": "var(--c-surface-container-high)",
		"note-fg": "var(--c-on-surface-variant)",
		"note-radius": "var(--shape-lg)",
		"skeleton-bg": "var(--c-surface-container-high)",
		"skeleton-text-height": "24px",
		"skeleton-hero-height": "220px",
		"skeleton-pulse-opacity": ".45",
		"connect-max-width": "1040px",
		"connect-art-size": "200px",
		"connect-art-offset": "-56px",
		"connect-art-bg": "color-mix(in srgb, currentColor 9%, transparent)",
		"connect-title-width": "9em",
		"connect-lead-width": "26em",
		"connect-step-size": "36px",
		"connect-right-min": "112px",
		"loader-small": "22px",
		"loader-large": "56px",
		"empty-pad": "96px",
		"empty-art-size": "120px",
		"empty-icon-size": "48px",
		"empty-text-width": "440px",
		"edit-bar-bg": "var(--c-secondary-container)",
		"edit-bar-fg": "var(--c-on-secondary-container)",
		"edit-bar-radius": "var(--shape-xl)",
		"edit-bar-height": "64px",
		"edit-tile-ring": "var(--c-outline-variant)",
		"edit-ring-width": "2px",
		"edit-handle-fg": "var(--c-on-surface-variant)",
		"add-slot-border": "var(--c-outline)",
		"add-slot-fg": "var(--c-on-surface-variant)",
		"add-slot-border-width": "2px",
		"add-slot-height": "var(--button-height)",
		"resize-handle-size": "16px",
		"resize-handle-inset": "6px",
		"resize-handle-stroke": "2px",
		"resize-badge-pad": "2px 8px",
		"drag-lift-scale": "1.03",
		"drag-shadow": "var(--shadow-overlay)",
		"drop-bg": "color-mix(in srgb, var(--c-primary) 12%, transparent)",
		"drop-border": "var(--c-primary)",
		"news-bg": "var(--c-surface)",
		"news-fg": "var(--c-on-surface)",
		"news-radius": "var(--shape-xl)",
		"news-icon-bg": "var(--c-primary)",
		"news-icon-fg": "var(--c-on-primary)",
		"news-icon-box": "40px",
		"rail-badge-size": "8px",
		"rail-badge-bg": "var(--c-primary)",
		"onboarding-stage-height": "440px",
		"onboarding-stage-phone": "208px",
		"onboarding-board-max": "480px",
		"onboarding-panel-min": "600px",
		"onboarding-dot-size": "10px",
		"onboarding-dot-current": "22px",
		"onboarding-badge-size": "28px",
		"onboarding-art-size": "112px",
		"onboarding-art-icon": "56px",
		"onboarding-option-min": "150px",
		"onboarding-pick-height": "56px",
		"onboarding-check-size": "32px",
		"onboarding-check-bg": "var(--c-primary)",
		"onboarding-check-fg": "var(--c-on-primary)",
		"onboarding-todo-bg": "var(--c-surface-container-highest)",
		"onboarding-shift": "24px",
		"onboarding-rise": "20px",
		"onboarding-arrive-scale": ".92",
		"onboarding-stagger": "60ms",
		"mini-board-radius": "var(--shape-xl)",
		"mini-tile-height": "30px",
		"mini-tile-compact": "22px",
		"mini-hero-height": "84px",
		"mini-dot-size": "12px",
		"mini-mark-height": "6px",
		"mini-icon-box": "18px",
		"next-bg": "var(--section-bg)",
		"next-fg": "var(--section-fg)",
		"next-radius": "var(--shape-xl)",
		"next-row-height": "56px",
		"next-step-min": "200px",
		"next-icon-bg": "var(--c-secondary-container)",
		"next-icon-fg": "var(--c-on-secondary-container)",
		"next-icon-box": "40px",
		"next-done-bg": "var(--c-primary)",
		"next-done-fg": "var(--c-on-primary)",
		"pointer-bg": "var(--c-inverse-surface)",
		"pointer-fg": "var(--c-inverse-on-surface)",
		"pointer-radius": "var(--shape-lg)",
		"pointer-width": "260px",
		"pointer-arrow": "8px",
		"pointer-gap": "12px",
		"chip-add-border": "var(--c-outline)",
		"chip-add-fg": "var(--c-on-surface-variant)",
		"icon-scroll-height": "260px",
		"icon-pick-size": "48px",
		"icon-pick-bg": "var(--c-surface-container-high)",
		"icon-pick-on-bg": "var(--c-secondary-container)",
		"icon-pick-on-fg": "var(--c-on-secondary-container)",
		"pick-row-height": "56px",
		"pick-icon-box": "36px",
		"pick-badge-fg": "var(--c-primary)",
		"rest-bg": "var(--c-surface)",
		"rest-fg": "var(--c-on-surface)",
		"rest-fg-muted": "var(--c-on-surface-variant)",
		"rest-accent": "var(--c-primary)",
		"rest-wave-track": "var(--c-secondary-container)",
		"rest-stale-wave": "var(--c-outline)",
		"rest-alarm-bg": "var(--c-error-container)",
		"rest-alarm-fg": "var(--c-on-error-container)",
		"rest-warn-bg": "var(--c-tertiary-container)",
		"rest-warn-fg": "var(--c-on-tertiary-container)",
		"rest-night-bg": "#000000",
		"rest-night-fg": "#3a3f38",
		"rest-night-alarm": "#96423b",
		"rest-night-message-bg": "#0b0c0b",
		"rest-night-message-fg": "#8a9086",
		"rest-night-message-muted": "#5f655c",
		"rest-night-message-line": "#1e211d",
		"rest-night-message-line-width": "1px",
		"rest-night-message-icon-bg": "#1a1d19",
		"widget-clock-size": "var(--density-greeting-size)",
		"widget-clock-wide-size": "calc(var(--density-greeting-size) * 1.45)",
		"widget-note-accent-bg": "var(--c-inverse-surface)",
		"widget-note-accent-fg": "var(--c-inverse-on-surface)",
		"widget-note-accent-icon-bg": "var(--c-inverse-primary)",
		"widget-note-accent-icon-fg": "var(--c-inverse-surface)",
		"widget-note-lines": "6",
		"widget-note-wide-lines": "4",
		"widget-note-tall-lines": "8",
		"widget-note-extra-lines": "14",
		"widget-link-arrow-bg": "var(--c-primary)",
		"widget-link-arrow-fg": "var(--c-on-primary)",
		"widget-max-height": "calc(var(--tile-height) * 4)",
		"widget-missing-border": "var(--c-outline)",
		"widget-gauge-width": "150px",
		"widget-gauge-stroke": "14",
		"widget-gauge-lift": "34px",
		"widget-gauge-fill": "var(--slider-fill)",
		"widget-gauge-track": "var(--slider-track)",
		"widget-weather-icon": "var(--c-primary)",
		"widget-weather-icon-size": "36px",
		"widget-weather-small-icon-size": "22px",
		"widget-weather-rule": "var(--c-outline-variant)",
		"widget-weather-rule-width": "1px",
		"calendar-1": "var(--c-primary)",
		"calendar-2": "var(--c-tertiary)",
		"calendar-3": "var(--c-secondary)",
		"calendar-4": "oklch(from var(--c-primary) l c calc(h + 60))",
		"calendar-5": "oklch(from var(--c-primary) l c calc(h + 180))",
		"calendar-6": "oklch(from var(--c-primary) l c calc(h + 300))",
		"widget-calendar-dot-size": "10px",
		"widget-calendar-time-width": "58px",
		"widget-calendar-range-width": "120px",
		"widget-calendar-rule": "var(--c-outline-variant)",
		"widget-calendar-rule-width": "1px",
		"widget-calendar-now-bg": "var(--tile-cell-bg)",
		"widget-calendar-chip-bg": "var(--tile-cell-bg)",
		"widget-calendar-chip-height": "32px",
		"widget-calendar-chip-icon-size": "18px",
		"widget-energy-icon": "var(--c-primary)",
		"widget-energy-icon-size": "36px",
		"widget-energy-sun": "var(--c-primary)",
		"widget-energy-use": "var(--c-tertiary)",
		"widget-energy-axis": "var(--c-outline-variant)",
		"widget-energy-chart-height": "76px",
		"widget-energy-device-bar": "var(--c-tertiary)",
		"widget-energy-device-bar-height": "8px",
		"widget-energy-name-width": "120px",
		"widget-energy-line-max": "60cqi",
		"widget-mood-pill-bg": "var(--c-tertiary-container)",
		"widget-mood-pill-fg": "var(--c-on-tertiary-container)",
		"widget-mood-done-bg": "var(--c-tertiary)",
		"widget-mood-done-fg": "var(--c-on-tertiary)",
		"widget-mood-pill-height": "var(--target-min)",
		"widget-mood-plus-border-width": "1px",
		"widget-person-bg": "var(--c-primary-container)",
		"widget-person-fg": "var(--c-on-primary-container)",
		"widget-person-away-ring": "var(--c-outline)",
		"widget-person-size": "32px",
		"widget-person-badge-size": "var(--icon-xs)",
		"widget-person-ring-width": "1.5px",
		"widget-timeline-time-fg": "var(--tile-state-fg)",
		"widget-timeline-rule": "var(--c-outline-variant)",
		"widget-timeline-rule-width": "1px",
		"widget-chart-strip-height": "36px",
		"camera-bg": "var(--c-surface-container-highest)",
		"camera-fg": "var(--c-on-surface)",
		"camera-scrim": "linear-gradient(to top, color-mix(in srgb, var(--c-scrim) 82%, transparent), color-mix(in srgb, var(--c-scrim) 32%, transparent) 55%, transparent)",
		"camera-scrim-fg": "#ffffff",
		"camera-radius": "var(--tile-radius)",
		"camera-badge-bg": "color-mix(in srgb, var(--c-scrim) 72%, transparent)",
		"camera-badge-fg": "#ffffff",
		"camera-motion-outline": "var(--c-primary)",
		"camera-ratio": "16 / 9",
		"camera-outline-width": "2px",
		"camera-badge-pad": "4px 10px",
		"camera-min-height": "160px",
		"camera-view-max-height": "60dvh",
		"box-state-inset": "0%",
		"box-state-bg": "var(--c-surface)",
		"box-state-fg": "var(--c-on-surface)",
		"box-state-pad": "2px 8px",
		"box-state-gap": "var(--space-4)",
		"box-state-radius": "var(--shape-full)",
		"box-warn-width": "2px",
		"box-warn-color": "var(--tile-icon-warn-bg)",
		"box-veil-bg": "color-mix(in srgb, var(--c-surface) 72%, transparent)",
		"box-outline-width": "1px",
		"box-outline-color": "var(--c-primary)",
		"box-control-bg": "var(--tile-bg)",
		"box-control-radius": "var(--shape-md)",
		"box-control-spread": "var(--space-4)",
		"box-bar-room": "56px",
		"box-bar-gap": "var(--space-8)",
		"box-bar-line-width": "1px",
		"box-bar-line": "var(--c-outline-variant)",
		"header-greeting-lines": "2",
		"header-greeting-line": "1.3",
		"header-greeting-bleed": ".16em",
		"section-title-lines": "2",
		"hero-title-lines": "2",
		"hero-line-lines": "3",
		"field-value-bg": "color-mix(in srgb, var(--c-primary) 14%, transparent)",
		"field-value-radius": "4px",
		"field-list-width": "340px",
		"field-list-row-height": "48px",
		"field-list-radius": "var(--shape-md)",
		"field-list-bg": "var(--c-surface-container)",
		"field-list-selected-bg": "var(--c-secondary-container)",
		"field-list-selected-fg": "var(--c-on-secondary-container)",
		"dialog-wide-width": "672px",
		"popup-max-width": "900px",
		"popup-board-max-width": "1200px",
		"popup-sheet-max-height": "90dvh",
		"popup-panel-height": "60dvh",
		"popup-scrim": "color-mix(in srgb, var(--c-scrim) 36%, transparent)",
		"popup-edge": "var(--c-outline-variant)",
		"popup-edge-width": "1px",
		"swipe-label-bg": "var(--c-surface-container-highest)",
		"swipe-label-fg": "var(--c-primary)",
		"page-photo": "none",
		"page-veil": "auto",
		"photo-veil-margin": "4",
		"photo-veil-max": "90",
		"veil-hatch": "repeating-linear-gradient(135deg, var(--c-on-surface-variant) 0 2px, transparent 2px 8px)",
		"veil-hatch-edge": "repeating-linear-gradient(135deg, transparent 0 2px, color-mix(in srgb, var(--c-surface) 65%, transparent) 2px 3px, transparent 3px 8px)",
		"veil-line": "var(--c-on-surface)",
		"veil-line-width": "2px",
		"files-card-min": "160px",
		"files-thumb-height": "120px",
		"files-row-thumb": "64px",
		"files-photo-height": "220px",
		"files-badge-bg": "color-mix(in srgb, var(--c-scrim) 68%, transparent)",
		"files-badge-fg": "#ffffff",
		"files-bar-height": "12px",
		"files-bar-track": "var(--c-surface-container-highest)",
		"files-bar-photo": "var(--c-primary)",
		"files-bar-font": "var(--c-tertiary)",
		"files-bar-icon": "var(--c-secondary)",
		"files-specimen-size": "44px",
		"files-seed-height": "72px",
		"files-add-size": "64px",
		"files-add-bg": "var(--c-primary-container)",
		"files-add-fg": "var(--c-on-primary-container)",
		"photo-preview-radius": "var(--shape-lg)",
		"photo-preview-height": "240px",
		"photo-focus-size": "48px",
		"photo-focus-ring": "4px",
		"photo-focus-fg": "#ffffff",
		"photo-focus-edge": "color-mix(in srgb, #000000 55%, transparent)",
		"album-thumb-size": "88px",
		"album-thumb-radius": "var(--shape-md)",
		"tile-picture-off": ".72",
		"photo-card-margin": "3",
		"photo-text-bg": "transparent",
		"photo-edge": "transparent",
		"photo-edge-width": "0px",
		"photo-on-edge": "transparent",
		"photo-on-edge-width": "0px",
		"photo-alert-edge": "transparent",
		"photo-alert-edge-width": "0px",
		"photo-ring-bg": "transparent",
		"photo-control-ground": "initial",
		"photo-control-fill": "initial",
		"photo-control-edge": "transparent",
		"photo-stale-opacity": "initial",
		"photo-stale-part": "initial",
		"photo-slider-opacity": "initial",
		"photo-full-bg": "initial",
		"list-row-height": "48px",
		"list-row-height-wall": "56px",
		"list-rule": "var(--c-outline-variant)",
		"list-rule-width": "1px",
		"list-fresh-row-bg": "color-mix(in srgb, var(--c-primary) 12%, transparent)",
		"list-fresh-bg": "var(--c-primary-container)",
		"list-fresh-fg": "var(--c-on-primary-container)",
		"list-add-bg": "var(--c-primary)",
		"list-add-fg": "var(--c-on-primary)",
		"list-hint-fg": "var(--field-label-fg)",
		"list-clear-fg": "var(--button-text-fg)",
		"style-card-min": "136px",
		"style-sample-size": "22px",
		"style-shape-size": "56px",
		"style-graph-height": "44px",
		"style-graph-stroke": "3px",
		"block-text-s": "var(--type-label-s-size)",
		"block-text-m": "var(--type-label-m-size)",
		"block-text-l": "var(--type-title-size)",
		"block-text-xl": "var(--type-value-size)",
		"block-gap-s": "var(--space-4)",
		"block-gap-m": "var(--space-12)",
		"block-gap-l": "var(--space-20)",
		"block-icon-s": "var(--icon-s)",
		"block-icon-m": "var(--icon-l)",
		"block-icon-l": "32px",
		"block-icon-xl": "48px",
		"dial-size-s": "56px",
		"dial-size-m": "72px",
		"dial-size-l": "84px",
		"dial-size-xl": "132px",
		"dial-track": "6px",
		"dial-knob": "14px",
		"ring-stroke": "6px",
		"dial-track-off": "var(--c-outline)",
		"dial-track-on": "color-mix(in srgb, var(--tile-on-fg) 64%, transparent)",
		"block-bar-height": "8px",
		"block-chip-height": "28px",
		"block-chart-height": "36px",
		"block-chart-line": "2px",
		"block-chart-dot": "8px",
		"block-image-radius": "var(--shape-md)",
		"block-auto-fg": "currentColor",
		"block-auto-fill": "var(--c-surface)",
		"block-auto-on-fill": "var(--c-on-surface)",
		"block-primary-fg": "var(--c-primary)",
		"block-primary-fill": "var(--c-primary)",
		"block-primary-on-fill": "var(--c-on-primary)",
		"block-secondary-fg": "var(--c-secondary)",
		"block-secondary-fill": "var(--c-secondary-container)",
		"block-secondary-on-fill": "var(--c-on-secondary-container)",
		"block-tertiary-fg": "var(--c-tertiary)",
		"block-tertiary-fill": "var(--c-tertiary-container)",
		"block-tertiary-on-fill": "var(--c-on-tertiary-container)",
		"block-surface-fg": "var(--c-on-surface)",
		"block-surface-fill": "var(--c-surface)",
		"block-surface-on-fill": "var(--c-on-surface)",
		"block-muted-fg": "var(--c-on-surface-variant)",
		"block-muted-fill": "var(--tile-cell-bg)",
		"block-muted-on-fill": "var(--c-on-surface-variant)",
		"block-on-auto-fg": "var(--tile-on-fg)",
		"block-on-auto-fill": "color-mix(in srgb, var(--tile-on-fg) 12%, transparent)",
		"block-on-auto-on-fill": "var(--tile-on-fg)",
		"block-on-primary-fg": "var(--tile-on-fg)",
		"block-on-primary-fill": "var(--tile-icon-on-bg)",
		"block-on-primary-on-fill": "var(--tile-icon-on-fg)",
		"block-on-secondary-fg": "var(--tile-on-fg)",
		"block-on-secondary-fill": "var(--block-secondary-fill)",
		"block-on-secondary-on-fill": "var(--block-secondary-on-fill)",
		"block-on-tertiary-fg": "var(--tile-on-fg)",
		"block-on-tertiary-fill": "var(--block-tertiary-fill)",
		"block-on-tertiary-on-fill": "var(--block-tertiary-on-fill)",
		"block-on-surface-fg": "var(--tile-on-fg)",
		"block-on-surface-fill": "var(--block-surface-fill)",
		"block-on-surface-on-fill": "var(--block-surface-on-fill)",
		"block-on-muted-fg": "var(--tile-on-fg)",
		"block-on-muted-fill": "var(--c-surface)",
		"block-on-muted-on-fill": "var(--c-on-surface-variant)",
		"pack-preview-height": "128px",
		"pack-mark-ask-bg": "var(--c-warn-container)",
		"pack-mark-ask-fg": "var(--c-on-warn-container)",
		"pack-mark-safe-bg": "var(--c-secondary-container)",
		"pack-mark-safe-fg": "var(--c-on-secondary-container)",
		"live-swatch-size": "28px",
		"plan-floor": "var(--c-surface-container-low)",
		"plan-room": "var(--c-surface-container-highest)",
		"plan-line": "var(--c-outline-variant)",
		"plan-wall": "var(--c-outline)",
		"plan-item": "color-mix(in srgb, var(--c-outline) 62%, transparent)",
		"plan-wall-width": "4.5px",
		"plan-line-width": "3px",
		"plan-item-width": "2.5px",
		"plan-dash": "12px 8px",
		"plan-radius": "var(--shape-lg)",
		"plan-dot": "22px",
		"plan-dot-small": "16px",
		"plan-dot-large": "30px",
		"plan-dot-ring": "3px",
		"plan-dot-edge": "2px",
		"plan-ring": "var(--c-on-surface)",
		"plan-icon": "36px",
		"plan-icon-small": "28px",
		"plan-icon-large": "48px",
		"plan-strip": "6px",
		"plan-name-size": "var(--type-body-s-size)",
		"plan-room-name-size": "var(--type-label-l-size)",
		"plan-plate": "color-mix(in srgb, var(--plan-room) 88%, transparent)",
		"plan-pill-bg": "var(--c-surface-container-lowest)",
		"plan-pill-line": "var(--c-outline-variant)",
		"plan-pill-width": "168px",
		"plan-glow-radius": "160px",
		"plan-glow-strength": ".7",
		"plan-glow-strength-dark": ".85",
		"plan-glow-warm": "#ffb74d",
		"plan-glow-cool": "#cfe3ff",
		"plan-ground-dim": "72%",
		"plan-open": "var(--c-primary)",
		"plan-pulse": "2.4s ease-out",
		"plan-height": "64dvh",
		"plan-height-phone": "70dvh",
		"plan-real-bg": "var(--c-surface-container-lowest)",
		"plan-real-fg": "var(--c-on-surface)",
		"plan-alarm-mark": "16px",
		"plan-alarm-ring": "3px",
		"plan-alarm-line": "2px",
		"plan-guide": "var(--c-primary)",
		"plan-area-on": "color-mix(in srgb, var(--plan-open) 32%, transparent)",
		"plan-area-least": ".16",
		"plan-area-most": ".62",
		"plan-area-away-width": "2px",
		"plan-pen-line": "var(--c-primary)",
		"plan-pen-width": "2px",
		"plan-corner-size": "14px",
		"plan-corner-bg": "var(--c-surface)",
		"plan-cross-size": "28px"
	}
};
// src/theme/bases.ts
var BASE_KNOBS = {
	rustig: {},
	leeg: {},
	uitbundig: {
		strength: "vivid",
		roundness: "very-round"
	},
	glas: {
		surfaces: "see-through",
		background: "gradient",
		strength: "vivid"
	},
	helder: {
		contrast: "highest",
		surfaces: "outlined",
		weight: 800,
		roundness: "slight"
	}
};
var STRONG_TILES = {
	"tile-on-bg": "var(--c-primary)",
	"tile-on-fg": "var(--c-on-primary)",
	"tile-icon-on-bg": "var(--c-on-primary)",
	"tile-icon-on-fg": "var(--c-primary)",
	"tile-on-slider-fill": "var(--c-on-primary)",
	"tile-on-slider-track": "color-mix(in srgb, var(--c-on-primary) 30%, transparent)"
};
var BASE_COMPONENTS = {
	rustig: {},
	leeg: {},
	uitbundig: {
		...STRONG_TILES,
		"page-bg": "color-mix(in srgb, var(--c-primary-container) 42%, var(--c-surface-container))",
		"section-hero-bg": "var(--c-tertiary-container)",
		"section-hero-fg": "var(--c-on-tertiary-container)"
	},
	glas: {
		"tile-on-bg": "color-mix(in srgb, var(--c-surface-bright) 92%, transparent)",
		"tile-on-fg": "var(--c-on-surface)",
		"tile-icon-on-bg": "var(--c-primary)",
		"tile-icon-on-fg": "var(--c-on-primary)"
	},
	helder: {
		...STRONG_TILES,
		"page-bg": "var(--c-surface)",
		"tile-bg": "var(--c-surface)",
		"tile-state-fg": "var(--c-on-surface)",
		"section-hero-bg": "var(--c-primary)",
		"section-hero-fg": "var(--c-on-primary)",
		"hero-wave-fg": "var(--c-on-primary)",
		"hero-wave-track": "color-mix(in srgb, var(--c-on-primary) 30%, transparent)",
		"hero-chart-line": "var(--c-on-primary)",
		"hero-chart-line-2": "color-mix(in srgb, var(--c-on-primary) 70%, transparent)",
		"hero-chart-area": "color-mix(in srgb, var(--c-on-primary) 20%, transparent)",
		"chart-tile-area": "color-mix(in srgb, var(--tile-fg) 26%, transparent)"
	}
};
var pane = (percent) => `color-mix(in srgb, var(--c-surface-container-lowest) ${percent}%, transparent)`;
var halfway = (role) => `color-mix(in srgb, var(--c-${role}) 50%, var(--c-on-surface))`;
var OVER_PHOTO = { glas: {
	"page-bg": "var(--c-surface)",
	"section-bg": pane(60),
	"section-hero-bg": pane(56),
	"section-hero-fg": "var(--c-on-surface)",
	"tile-bg": pane(50),
	"tile-frameless-bg": pane(50),
	"tile-unavailable-bg": pane(50),
	"tile-icon-bg": "color-mix(in srgb, var(--c-on-surface) 14%, transparent)",
	"tile-frameless-inner-bg": "color-mix(in srgb, var(--c-on-surface) 14%, transparent)",
	"tile-cell-bg": "color-mix(in srgb, var(--c-on-surface) 9%, transparent)",
	"chart-tile-area": "color-mix(in srgb, currentColor 10%, transparent)",
	"tile-on-bg": "color-mix(in srgb, var(--c-secondary-container) 64%, transparent)",
	"photo-on-edge": "color-mix(in srgb, var(--c-secondary) 55%, transparent)",
	"photo-on-edge-width": "1px",
	"tile-state-fg": "var(--c-on-surface)",
	"tile-icon-fg": "var(--c-on-surface)",
	"section-count-fg": "var(--c-on-surface)",
	"section-menu-trigger-fg": "var(--c-on-surface)",
	"add-slot-fg": "var(--c-on-surface)",
	"block-primary-fg": halfway("primary"),
	"block-secondary-fg": halfway("secondary"),
	"block-tertiary-fg": halfway("tertiary"),
	"block-muted-fg": "var(--c-on-surface)",
	"block-muted-on-fill": "var(--c-on-surface)",
	"block-on-auto-fill": "var(--c-surface)",
	"block-on-auto-on-fill": "var(--c-on-surface)",
	"list-hint-fg": "var(--c-on-surface)",
	"list-clear-fg": halfway("primary"),
	"chart-label-fg": "color-mix(in srgb, currentColor 84%, transparent)",
	"dial-track-off": "var(--c-on-surface-variant)",
	"dial-track-on": "color-mix(in srgb, var(--tile-on-fg) 72%, transparent)",
	"chip-bg": pane(60),
	"photo-text-bg": pane(60),
	"nav-bar-bg": "var(--c-surface)",
	"photo-edge": "color-mix(in srgb, var(--c-on-surface) 20%, transparent)",
	"photo-edge-width": "1px",
	"tile-outline": "var(--photo-edge)",
	"tile-outline-width": "var(--photo-edge-width)",
	"section-outline": "var(--photo-edge)",
	"section-outline-width": "var(--photo-edge-width)",
	"photo-alert-edge": "var(--c-error)",
	"photo-alert-edge-width": "3px",
	"photo-ring-bg": "var(--c-surface)",
	"photo-control-ground": "100%",
	"photo-control-fill": "color-mix(in srgb, currentColor 13%, transparent)",
	"photo-control-edge": "color-mix(in srgb, currentColor 24%, transparent)",
	"photo-stale-opacity": ".75",
	"photo-stale-part": "50%",
	"photo-slider-opacity": "1",
	"photo-full-bg": "var(--tile-bg)"
} };
var OVER_PHOTO_CONTRAST = { glas: { "tile-on-bg": "color-mix(in srgb, color-mix(in srgb, var(--c-secondary) 30%, var(--c-surface-container-lowest)) 64%, transparent)" } };
var PROTECTED_NAMES = Object.freeze([
	"--tile-alert-bg",
	"--tile-alert-fg",
	"--tile-icon-alert-bg",
	"--tile-icon-alert-fg",
	"--tile-badge-fg",
	"--chip-alert-bg",
	"--chip-alert-fg",
	"--banner-bg",
	"--banner-fg",
	"--button-danger-fg",
	"--field-error",
	"--rest-alarm-bg",
	"--rest-alarm-fg",
	"--rest-night-alarm",
	...Object.keys(rustigExpressive.system).filter((name) => name.startsWith("layer-")).map((name) => `--${name}`),
	"--target-min",
	"--hold-step",
	"--space-8",
	"--nav-bar-height",
	"--dimmer-height",
	"--dimmer-grow",
	"--hero-wave-length",
	"--hero-wave-amplitude",
	"--hero-wave-gap",
	"--hero-wave-height",
	"--banner-wave-width",
	"--banner-wave-height",
	"--banner-wave-length",
	"--banner-wave-amplitude",
	"--rest-night-shift-x",
	"--rest-night-shift-y",
	"--motion-drift",
	"--ramp-hue",
	"--ramp-temperature",
	"--rest-warn-bg",
	"--rest-warn-fg",
	"--tile-warn-bg",
	"--tile-warn-fg",
	"--tile-icon-warn-bg",
	"--tile-icon-warn-fg",
	"--tile-cell-warn-bg",
	"--tile-cell-warn-fg",
	"--tank-warn-fill",
	"--tank-warn-track",
	"--tank-alert-fill",
	"--tank-alert-track",
	"--font-family-safe",
	"--box-state-bg",
	"--box-state-fg",
	"--box-state-pad",
	"--box-state-gap",
	"--box-state-radius",
	"--box-state-size",
	"--box-state-small-size",
	"--box-state-line",
	"--box-state-weight",
	"--box-state-icon",
	"--box-state-bleed",
	"--box-state-face",
	"--box-state-value",
	"--box-warn-width",
	"--box-warn-color",
	"--box-veil-bg",
	"--box-outline-width",
	"--box-outline-color",
	"--box-control-bg",
	"--box-control-radius",
	"--box-control-spread",
	"--box-bar-room",
	"--box-bar-gap",
	"--box-bar-line-width",
	"--box-bar-line",
	"--popup-max-width",
	"--popup-board-max-width",
	"--popup-sheet-max-height",
	"--popup-panel-height",
	"--popup-scrim",
	"--popup-edge",
	"--popup-edge-width",
	...Object.keys({
		...rustigExpressive.system,
		...rustigExpressive.components
	}).filter((name) => /^(files|photo|veil|frame|album)-/.test(name)).map((name) => `--${name}`),
	...Object.keys({
		...rustigExpressive.system,
		...rustigExpressive.components
	}).filter((name) => /^(pack|live|living)-/.test(name)).map((name) => `--${name}`),
	...Object.keys(rustigExpressive.system).filter((name) => /^(corner|full-alarm|point-at|code|workbench)-/.test(name)).map((name) => `--${name}`),
	"--plan-real-bg",
	"--plan-real-fg",
	"--plan-alarm-mark",
	"--plan-alarm-ring",
	"--plan-alarm-line",
	"--plan-guide",
	"--plan-pen-line",
	"--plan-pen-width",
	"--plan-corner-size",
	"--plan-corner-bg",
	"--plan-cross-size",
	"--tile-picture-off",
	"--list-row-height",
	"--list-row-height-wall",
	"--tile-more-room",
	"--motion-live",
	"--font-family-control",
	"--shape-icon-off",
	"--shape-icon-on",
	"--shape-icon-still"
]);
var LIVE_START = "--live-";
var PROTECTED = new Set(PROTECTED_NAMES);
var isProtectedName = (name) => PROTECTED.has(name) || name.startsWith(LIVE_START);
var LAMP_START = `${LIVE_START}lamp-`;
var LAMP_REST = /^[a-z][a-z0-9-]*$/;
var isLiveLamp = (name) => name.startsWith(LAMP_START) && LAMP_REST.test(name.slice(LAMP_START.length));
var DASHBOARD_ROLES = /* @__PURE__ */ new Set([
	"--c-error",
	"--c-on-error",
	"--c-error-container",
	"--c-on-error-container",
	...WARN_ROLES.map((role) => `--c-${role}`)
]);
// src/theme/legible.ts
var CLEAR$2 = {
	r: 0,
	g: 0,
	b: 0,
	a: 0
};
var DEPTH$1 = 12;
var hex$2 = (value) => ({
	r: parseInt(value.slice(1, 3), 16) / 255,
	g: parseInt(value.slice(3, 5), 16) / 255,
	b: parseInt(value.slice(5, 7), 16) / 255,
	a: value.length === 9 ? parseInt(value.slice(7, 9), 16) / 255 : 1
});
function parts(text) {
	const out = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i += 1) if (text[i] === "(") depth += 1;
	else if (text[i] === ")") depth -= 1;
	else if (text[i] === "," && depth === 0) {
		out.push(text.slice(start, i).trim());
		start = i + 1;
	}
	out.push(text.slice(start).trim());
	return out;
}
function mix(a, pa, b, pb) {
	const total = pa + pb;
	const [wa, wb] = [pa / total, pb / total];
	const alpha = a.a * wa + b.a * wb;
	const scale = Math.min(1, total);
	if (alpha === 0) return { ...CLEAR$2 };
	const channel = (k) => (a[k] * a.a * wa + b[k] * b.a * wb) / alpha;
	return {
		r: channel("r"),
		g: channel("g"),
		b: channel("b"),
		a: alpha * scale
	};
}
function coloursOf(value, tokens, current = null, depth = 0) {
	const text = value.trim();
	if (depth > DEPTH$1) return null;
	if (/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(text)) return [hex$2(text)];
	if (text === "transparent") return [{ ...CLEAR$2 }];
	if (/^currentcolor$/i.test(text)) return current ? [current] : null;
	const reference = /^var\((--[a-z0-9-]+)\)$/i.exec(text);
	if (reference) {
		const next = tokens[reference[1]];
		return next === void 0 ? null : coloursOf(next, tokens, current, depth + 1);
	}
	const mixed = /^color-mix\(in srgb,(.*)\)$/i.exec(text);
	if (mixed) {
		const [first, second] = parts(mixed[1]);
		if (first === void 0 || second === void 0) return null;
		const side = (part) => {
			const match = /^(.*?)(?:\s+(\d+(?:\.\d+)?)%)?$/.exec(part);
			return {
				colour: coloursOf(match[1], tokens, current, depth + 1),
				percent: match[2] === void 0 ? null : Number(match[2])
			};
		};
		const a = side(first);
		const b = side(second);
		if (!a.colour || !b.colour) return null;
		const pa = a.percent ?? (b.percent === null ? 50 : 100 - b.percent);
		const pb = b.percent ?? 100 - pa;
		return a.colour.flatMap((ca) => b.colour.map((cb) => mix(ca, pa / 100, cb, pb / 100)));
	}
	const gradient = /^linear-gradient\((.*)\)$/i.exec(text);
	if (gradient) {
		const stops = parts(gradient[1]).filter((part) => !/^\d+deg$/.test(part)).map((part) => coloursOf(part.replace(/\s+\d+%$/, ""), tokens, current, depth + 1));
		return stops.some((stop) => stop === null) ? null : stops.flat();
	}
	return null;
}
var over = (top, under) => {
	const a = top.a + under.a * (1 - top.a);
	if (a === 0) return { ...CLEAR$2 };
	const channel = (k) => (top[k] * top.a + under[k] * under.a * (1 - top.a)) / a;
	return {
		r: channel("r"),
		g: channel("g"),
		b: channel("b"),
		a
	};
};
var luminance = ({ r, g, b }) => {
	const linear = (v) => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
	return .2126 * linear(r) + .7152 * linear(g) + .0722 * linear(b);
};
function contrastOf(a, b) {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + .05) / (lo + .05);
}
var page = ["--page-bg"];
var section = ["--section-bg", ...page];
var tile = ["--tile-bg", ...section];
var tileOn = ["--tile-on-bg", ...section];
var TEXT_PAIRS = Object.freeze([
	{
		id: "page",
		fg: "--page-fg",
		stack: page,
		min: 4.5
	},
	{
		id: "header",
		fg: "--header-eyebrow-fg",
		stack: page,
		min: 4.5
	},
	{
		id: "rail",
		fg: "--rail-item-fg",
		stack: page,
		min: 4.5
	},
	{
		id: "rail-active",
		fg: "--rail-indicator-fg",
		stack: ["--rail-indicator-bg", ...page],
		min: 4.5
	},
	{
		id: "chip",
		fg: "--chip-fg",
		stack: ["--chip-bg", ...page],
		min: 4.5
	},
	{
		id: "section",
		fg: "--section-fg",
		stack: section,
		min: 4.5
	},
	{
		id: "section-count",
		fg: "--section-count-fg",
		stack: section,
		min: 4.5
	},
	{
		id: "hero",
		fg: "--section-hero-fg",
		stack: ["--section-hero-bg", ...page],
		min: 4.5
	},
	{
		id: "hero-wave",
		fg: "--hero-wave-fg",
		stack: ["--section-hero-bg", ...page],
		min: 3
	},
	{
		id: "tile",
		fg: "--tile-fg",
		stack: tile,
		min: 4.5
	},
	{
		id: "tile-state",
		fg: "--tile-state-fg",
		stack: tile,
		min: 4.5
	},
	{
		id: "tile-icon",
		fg: "--tile-icon-fg",
		stack: ["--tile-icon-bg", ...tile],
		min: 3
	},
	{
		id: "tile-on",
		fg: "--tile-on-fg",
		stack: tileOn,
		min: 4.5
	},
	{
		id: "tile-icon-on",
		fg: "--tile-icon-on-fg",
		stack: ["--tile-icon-on-bg", ...tileOn],
		min: 3
	},
	{
		id: "tile-on-slider",
		fg: "--tile-on-slider-fill",
		stack: tileOn,
		min: 3
	},
	{
		id: "tile-alert",
		fg: "--tile-alert-fg",
		stack: ["--tile-alert-bg", ...section],
		min: 4.5
	},
	{
		id: "tile-warn",
		fg: "--tile-warn-fg",
		stack: ["--tile-warn-bg", ...section],
		min: 4.5
	},
	{
		id: "tile-icon-warn",
		fg: "--tile-icon-warn-fg",
		stack: [
			"--tile-icon-warn-bg",
			"--tile-warn-bg",
			...section
		],
		min: 3
	},
	{
		id: "tile-cell-warn",
		fg: "--tile-cell-warn-fg",
		stack: ["--tile-cell-warn-bg", ...tile],
		min: 4.5
	},
	{
		id: "flow",
		fg: "--flow-fg",
		stack: ["--flow-bg", ...section],
		min: 4.5
	},
	{
		id: "sheet",
		fg: "--sheet-fg",
		stack: ["--sheet-bg"],
		min: 4.5
	},
	{
		id: "button",
		fg: "--button-filled-fg",
		stack: ["--button-filled-bg", "--sheet-bg"],
		min: 4.5
	},
	{
		id: "snackbar",
		fg: "--snackbar-fg",
		stack: ["--snackbar-bg"],
		min: 4.5
	},
	{
		id: "banner",
		fg: "--banner-fg",
		stack: ["--banner-bg", ...page],
		min: 4.5
	},
	{
		id: "rest",
		fg: "--rest-fg",
		stack: ["--rest-bg"],
		min: 4.5
	},
	{
		id: "hero-chart",
		fg: "--hero-chart-line",
		stack: ["--section-hero-bg", ...page],
		min: 3
	},
	{
		id: "window-chart",
		fg: "--chart-line",
		stack: ["--sheet-row-bg", "--sheet-bg"],
		min: 3
	},
	{
		id: "chart-tip",
		fg: "--chart-tip-fg",
		stack: ["--chart-tip-bg", "--sheet-bg"],
		min: 4.5
	},
	{
		id: "chart-band",
		fg: "--chart-band-on",
		stack: [
			"--chart-band-track",
			"--sheet-row-bg",
			"--sheet-bg"
		],
		current: "--sheet-fg",
		min: 3
	},
	{
		id: "tile-trend",
		fg: "--tile-fg",
		stack: ["--chart-tile-area", ...tile],
		current: "--tile-fg",
		min: 4.5
	},
	{
		id: "tile-trend-state",
		fg: "--tile-state-fg",
		stack: ["--chart-tile-area", ...tile],
		current: "--tile-fg",
		min: 4.5
	},
	{
		id: "mood",
		fg: "--widget-mood-pill-fg",
		stack: ["--widget-mood-pill-bg", ...tile],
		min: 4.5
	},
	{
		id: "mood-done",
		fg: "--widget-mood-done-fg",
		stack: ["--widget-mood-done-bg", ...tile],
		min: 4.5
	},
	{
		id: "person",
		fg: "--widget-person-fg",
		stack: ["--widget-person-bg", ...tile],
		min: 4.5
	},
	{
		id: "timeline-time",
		fg: "--widget-timeline-time-fg",
		stack: tile,
		min: 4.5
	},
	{
		id: "chart-line-3",
		fg: "--chart-line-3",
		stack: ["--sheet-row-bg", "--sheet-bg"],
		min: 3
	},
	{
		id: "chart-line-4",
		fg: "--chart-line-4",
		stack: ["--sheet-row-bg", "--sheet-bg"],
		min: 3
	}
]);
var BLOCK_ROLES = [
	"auto",
	"primary",
	"secondary",
	"tertiary",
	"surface",
	"muted"
];
var blocks = (start, on, current) => BLOCK_ROLES.flatMap((role) => [{
	id: `${start}${role}`,
	fg: `--${start}${role}-fg`,
	stack: on,
	current,
	min: 4.5
}, {
	id: `${start}${role}-pill`,
	fg: `--${start}${role}-on-fill`,
	stack: [`--${start}${role}-fill`, ...on],
	current,
	min: 4.5
}]);
var BLOCK_PAIRS = Object.freeze([
	...blocks("block-", tile, "--tile-fg"),
	...blocks("block-on-", tileOn, "--tile-on-fg"),
	{
		id: "dial-off",
		fg: "--dial-track-off",
		stack: tile,
		current: "--tile-fg",
		min: 3
	},
	{
		id: "dial-on",
		fg: "--dial-track-on",
		stack: tileOn,
		current: "--tile-on-fg",
		min: 3
	}
]);
var BY_ID = new Map([...TEXT_PAIRS, ...BLOCK_PAIRS].map((pair) => [pair.id, pair]));
var pairOf = (id) => BY_ID.get(id);
var OF_BLOCKS = /^--(?:block|dial)-/;
function saidOf(tokens, own, name) {
	if (own.has(name)) return true;
	const other = /^var\((--block-[a-z-]+)\)$/.exec(tokens[name] ?? "")?.[1];
	return other !== void 0 && saidOf(tokens, own, other);
}
function pairsFor(tokens, own) {
	const said = new Set([...own].filter((name) => OF_BLOCKS.test(name)));
	return said.size === 0 ? TEXT_PAIRS : [...TEXT_PAIRS, ...BLOCK_PAIRS.filter(({ fg, stack }) => [fg, ...stack].some((name) => saidOf(tokens, said, name)))];
}
function legibility(tokens, pairs = TEXT_PAIRS, under) {
	return pairs.map(({ id, fg, stack, min, current }) => {
		let grounds = [{
			r: 1,
			g: 1,
			b: 1,
			a: 1
		}];
		for (const name of [...stack].reverse()) {
			const value = tokens[name];
			const text = current === void 0 || tokens[current] === void 0 ? null : coloursOf(tokens[current], tokens, grounds[0])?.[0] ?? null;
			const instead = name === under?.token ? under.grounds : null;
			const colours = instead ?? (value === void 0 ? null : coloursOf(value, tokens, text));
			if (!colours || instead?.length === 0) return {
				id,
				ratio: 0,
				ok: false
			};
			grounds = grounds.flatMap((ground) => colours.map((colour) => over(colour, ground)));
		}
		let ratio = Infinity;
		const around = current === void 0 ? null : coloursOf(tokens[current] ?? "", tokens)?.[0] ?? null;
		const same = coloursOf(tokens[fg] ?? "", tokens, around);
		for (const ground of grounds) {
			const text = same ?? coloursOf(tokens[fg] ?? "", tokens, ground);
			if (!text) return {
				id,
				ratio: 0,
				ok: false
			};
			for (const colour of text) ratio = Math.min(ratio, contrastOf(over(colour, ground), ground));
		}
		return {
			id,
			ratio: Math.round(ratio * 100) / 100,
			ok: ratio >= min
		};
	});
}
function groundsOf(tokens, stack, ...beneath) {
	let grounds = beneath.length > 0 ? [...beneath] : [WHITE$2];
	for (const name of [...stack].reverse()) {
		const value = tokens[name];
		const colours = value === void 0 ? null : coloursOf(value, tokens);
		if (!colours) return null;
		grounds = grounds.flatMap((ground) => colours.map((colour) => over(colour, ground)));
	}
	return grounds;
}
var distance$1 = (a, b) => Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b) / Math.sqrt(3);
var DANGER_DISTANCE = .04;
var PLAIN_IN_FRAME = [
	["--tile-bg"],
	["--tile-on-bg"],
	["--flow-bg"],
	["--camera-bg", "--camera-bg"]
];
var PLAIN_ON_PAGE = [["--tile-frameless-bg"], ...PLAIN_IN_FRAME.slice(1)];
var ON_PLAN = [["--plan-floor"], ["--plan-room", "--plan-floor"]].flatMap((under) => [under, ...[
	"--plan-plate",
	"--plan-pill-bg",
	"--plan-area-on"
].map((own) => [own, ...under])]);
var SAID_OF_PLAN = [...new Set(ON_PLAN.flat()), "--plan-open"];
var MARK = 3;
var PANE = .4;
function alarmLine(tokens) {
	const [colour] = Number.parseFloat(tokens["--photo-alert-edge-width"] ?? "0") > 0 && coloursOf(tokens["--photo-alert-edge"] ?? "", tokens) || [];
	return colour?.a === 1 ? colour : null;
}
function dangerStandsOut(tokens, photo = []) {
	const page = groundsOf(tokens, ["--page-bg"]);
	if (!page) return false;
	const line = photo.length > 0 ? alarmLine(tokens) : null;
	const isPane = (tile) => (coloursOf(tokens[tile[0]] ?? "", tokens) ?? []).every(({ a }) => a >= PANE);
	const apart = (tile, under, beneath) => {
		const [plain, alert] = [tile, ["--tile-alert-bg"]].map((own) => groundsOf(tokens, [...own, ...under], ...beneath));
		const around = line && isPane(tile) ? line : null;
		return !!plain && !!alert && plain.every((a) => alert.every((b) => distance$1(a, b) >= DANGER_DISTANCE || around !== null && [a, b].every((ground) => contrastOf(around, ground) >= MARK)));
	};
	const seen = [...page, ...photo];
	if (!apart(["--tile-bg"], ["--section-bg"], seen)) return false;
	if (SAID_OF_PLAN.some((name) => tokens[name] !== void 0 && tokens[name] !== rustigExpressive.components[name.slice(2)]) && ON_PLAN.some((drawn) => [["--section-bg"], []].some((under) => !apart(drawn, under, page)))) return false;
	return photo.length === 0 || [[PLAIN_IN_FRAME, ["--section-bg"]], [PLAIN_ON_PAGE, []]].every(([tiles, under]) => tiles.every((tile) => apart(tile, under, seen) || !apart(tile, under, page)));
}
var TILE_GROUNDS = [
	"--tile-on-bg",
	"--flow-bg",
	"--camera-bg",
	"--tile-frameless-bg"
];
function warnStandsOut(tokens) {
	const plain = groundsOf(tokens, [
		"--tile-bg",
		"--section-bg",
		"--page-bg"
	]);
	const warn = groundsOf(tokens, [
		"--tile-warn-bg",
		"--section-bg",
		"--page-bg"
	]);
	const alert = groundsOf(tokens, [
		"--tile-alert-bg",
		"--section-bg",
		"--page-bg"
	]);
	if (!plain || !warn || !alert) return false;
	return warn.every((a) => [...plain, ...alert].every((b) => distance$1(a, b) >= DANGER_DISTANCE));
}
var WHITE$2 = {
	r: 1,
	g: 1,
	b: 1,
	a: 1
};
// src/theme/leeg.ts
var SYSTEM_LETTER = "system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif";
var ACCENT = {
	light: "#1d4ed8",
	dark: "#7aa2ff"
};
var NEUTRAL = {
	light: {
		"secondary": "#4b5563",
		"on-secondary": "#ffffff",
		"secondary-container": "#e5e7eb",
		"on-secondary-container": "#111827",
		"surface": "#ffffff",
		"surface-dim": "#e5e7eb",
		"surface-bright": "#ffffff",
		"surface-container-lowest": "#ffffff",
		"surface-container-low": "#f9fafb",
		"surface-container": "#f3f4f6",
		"surface-container-high": "#eceef1",
		"surface-container-highest": "#e5e7eb",
		"on-surface": "#111111",
		"on-surface-variant": "#374151",
		"outline": "#6b7280",
		"outline-variant": "#d1d5db",
		"inverse-surface": "#111111",
		"inverse-on-surface": "#ffffff",
		"scrim": "#000000",
		"shadow": "#000000"
	},
	dark: {
		"secondary": "#9ca3af",
		"on-secondary": "#111111",
		"secondary-container": "#2a2d33",
		"on-secondary-container": "#e5e7eb",
		"surface": "#0d0d0f",
		"surface-dim": "#0d0d0f",
		"surface-bright": "#26282c",
		"surface-container-lowest": "#08080a",
		"surface-container-low": "#131417",
		"surface-container": "#17181b",
		"surface-container-high": "#1f2024",
		"surface-container-highest": "#2a2b30",
		"on-surface": "#f5f5f5",
		"on-surface-variant": "#b4b8bf",
		"outline": "#8b9099",
		"outline-variant": "#3a3d44",
		"inverse-surface": "#f5f5f5",
		"inverse-on-surface": "#111111",
		"scrim": "#000000",
		"shadow": "#000000"
	}
};
var CONTAINER_SHARE = {
	light: .18,
	dark: .4
};
var rgb = (value) => ({
	r: parseInt(value.slice(1, 3), 16) / 255,
	g: parseInt(value.slice(3, 5), 16) / 255,
	b: parseInt(value.slice(5, 7), 16) / 255,
	a: 1
});
var hexOf$2 = ({ r, g, b }) => `#${[
	r,
	g,
	b
].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")}`;
var mixed$1 = (a, b, share) => {
	const [x, y] = [rgb(a), rgb(b)];
	return hexOf$2({
		r: x.r * share + y.r * (1 - share),
		g: x.g * share + y.g * (1 - share),
		b: x.b * share + y.b * (1 - share),
		a: 1
	});
};
var textOn = (ground) => contrastOf(rgb("#111111"), rgb(ground)) >= contrastOf(rgb("#ffffff"), rgb(ground)) ? "#111111" : "#ffffff";
var stands = (mark, ground) => contrastOf(rgb(mark), rgb(ground)) >= 3.5;
var TEXT_MIN = 4.5;
var leegContainer = (mode, accent) => mixed$1(accent, NEUTRAL[mode]["surface"], CONTAINER_SHARE[mode]);
function leegColours(mode, chosen, container = leegContainer(mode, chosen ?? ACCENT[mode])) {
	const accent = (chosen ?? ACCENT[mode]).toLowerCase();
	const neutral = NEUTRAL[mode];
	const onContainer = textOn(container);
	const roles = {
		...neutral,
		"primary": accent,
		"on-primary": textOn(accent),
		"primary-container": container,
		"on-primary-container": onContainer,
		"tertiary": accent,
		"on-tertiary": textOn(accent),
		"tertiary-container": container,
		"on-tertiary-container": onContainer,
		"inverse-primary": mixed$1(accent, neutral["inverse-surface"], .5)
	};
	const onContainerMark = stands(accent, container) ? "var(--c-primary)" : "var(--c-on-primary-container)";
	const onRowMark = stands(accent, neutral["surface-container-high"]) && stands(accent, neutral["surface"]) ? "var(--c-primary)" : "var(--c-on-surface)";
	const reads = [neutral["surface-container-high"], neutral["surface"]].every((ground) => contrastOf(rgb(accent), rgb(ground)) >= TEXT_MIN);
	return {
		roles: Object.fromEntries(Object.entries(roles).map(([role, value]) => [`--c-${role}`, value])),
		marks: {
			"--tile-on-slider-fill": onContainerMark,
			"--hero-wave-fg": onContainerMark,
			"--hero-chart-line": onContainerMark,
			"--chart-line": onRowMark,
			"--chart-band-on": onRowMark,
			...reads ? {} : {
				"--block-primary-fg": "var(--c-on-surface)",
				"--block-tertiary-fg": "var(--c-on-surface)"
			}
		}
	};
}
var chosenAccent = (seed) => seed.toLowerCase() === rustigExpressive.color.defaultSeed ? null : seed;
var LEEG_SYSTEM = Object.freeze({
	"shape-xs": "0px",
	"shape-sm": "0px",
	"shape-md": "0px",
	"shape-lg": "0px",
	"shape-xl": "0px",
	"shape-2xl": "0px",
	"shape-circle": "inset(0)",
	"shape-cookie": "inset(0)",
	"shape-clover": "inset(0)",
	"shape-flower": "inset(0)",
	"font-family": SYSTEM_LETTER,
	"motion-spatial": "0ms",
	"motion-effects": "0ms",
	"duration-spatial": "0ms",
	"motion-arrive": "0ms",
	"motion-wave": "0s",
	"motion-banner-wave": "0s",
	"press-scale": "1"
});
var LEEG_COMPONENTS = Object.freeze({
	"hero-wave-scale": "0",
	"tile-radius-pressed": "var(--shape-lg)",
	"flow-press-scale": "1",
	"drag-lift-scale": "1"
});
// src/value-text/types.ts
var VALUE_TEXT_LIMITS = {
	length: {
		greeting: 160,
		title: 120,
		heroName: 120,
		heroLine: 120,
		note: 500,
		plan: 120
	},
	values: 40,
	choices: 20,
	depth: 4,
	slots: 8,
	slotName: 24,
	steps: 1e3,
	output: 1e3
};
var SHAPE = /^[a-z][a-z0-9_]*$/;
var RESERVED = /* @__PURE__ */ new Set([
	"value",
	"state",
	"name",
	"room",
	"level",
	"greeting",
	"net",
	"time",
	"date",
	"day",
	"on",
	"count",
	"alarm",
	"line",
	"active",
	"warn",
	"unavailable",
	"hour",
	"minute",
	"weekday",
	"if",
	"elif",
	"else",
	"end",
	"and",
	"or",
	"not",
	"true",
	"false",
	"constructor",
	"prototype",
	"toString"
]);
var CAPABILITY = /^(?:(?:dim|onoff|locked|button|presence)$|(?:measure|meter|alarm|target|light|volume|speaker|windowcoverings|thermostat|garagedoor|homealarm|vacuumcleaner)_)/;
function slotNameProblem(name, taken = []) {
	if (name === "") return "empty";
	if (name.length > VALUE_TEXT_LIMITS.slotName || !SHAPE.test(name)) return "shape";
	if (RESERVED.has(name)) return "reserved";
	if (CAPABILITY.test(name)) return "capability";
	return taken.includes(name) ? "taken" : null;
}
// src/theme/look.ts
var BASES = [
	"rustig",
	"uitbundig",
	"glas",
	"helder"
];
var KNOB_VALUES = {
	roundness: [
		"square",
		"slight",
		"round",
		"very-round"
	],
	strength: [
		"grey",
		"soft",
		"normal",
		"vivid"
	],
	contrast: [
		"normal",
		"high",
		"highest"
	],
	letter: [
		"sans",
		"system",
		"serif"
	],
	weight: [
		500,
		600,
		700,
		800
	],
	surfaces: [
		"solid",
		"see-through",
		"outlined"
	],
	background: ["plain", "gradient"]
};
var RUSTIG_KNOBS = Object.freeze({
	roundness: "round",
	strength: "normal",
	contrast: "normal",
	letter: "sans",
	weight: 600,
	surfaces: "solid",
	background: "plain"
});
var VALUE_LAYERS = [
	"both",
	"light",
	"dark"
];
var builtIn = (base, name) => Object.freeze({
	format: 1,
	id: base,
	name,
	maker: "",
	base,
	seed: null,
	userSeed: true,
	knobs: Object.freeze({}),
	app: ""
});
var BUILT_IN = Object.freeze([
	builtIn("rustig", "Rustig"),
	builtIn("uitbundig", "Uitbundig"),
	builtIn("glas", "Glas"),
	builtIn("helder", "Helder")
]);
var isBase = (value) => BASES.includes(value);
// src/files/limits.ts
var FILE_LIMITS = {
	piece: 393216,
	photo: 1048576,
	font: 1572864,
	icon: 262144,
	small: 204800,
	light: 8192,
	photoSide: 1920,
	smallSide: 480,
	bytes: 52428800,
	files: 500,
	aliases: 5,
	name: 40,
	trashDays: 7,
	addsPerMinute: 60,
	input: 26214400,
	pixels: 4e7,
	pixelsWebkit: 24e6,
	canvas: 16e6
};
var INCOMING_LIMITS = {
	bytes: 8388608,
	files: 200
};
// src/files/names.ts
var NAME$3 = new RegExp(`^[a-z][a-z0-9-]{0,${FILE_LIMITS.name - 1}}$`);
var isFileName = (raw) => typeof raw === "string" && NAME$3.test(raw);
// src/files/resolve.ts
var PREFIX = "asset:";
function assetName(value) {
	const name = value.startsWith(PREFIX) ? value.slice(6) : null;
	return isFileName(name) ? name : null;
}
// src/theme/css/tokens.ts
var isNameStart = (c) => {
	const code = c.charCodeAt(0);
	const small = code | 32;
	return small >= 97 && small <= 122 || code === 95 || code >= 128;
};
var isDigit = (c) => c !== void 0 && c >= "0" && c <= "9";
var isName$1 = (c) => isNameStart(c) || isDigit(c) || c === "-";
var isHex = (c) => c !== void 0 && /[0-9a-fA-F]/.test(c);
var isSpace = (c) => c === " " || c === "	" || c === "\n" || c === "\r" || c === "\f";
var MAX_CODE_POINT = 1114111;
function tokenize(input) {
	const text = input.replace(/\r\n?|\f/g, "\n").replace(/\0/g, "�");
	const tokens = [];
	let at = 0;
	let line = 1;
	const peek = (offset = 0) => text[at + offset];
	const next = () => {
		const c = text[at++];
		if (c === "\n") line += 1;
		return c;
	};
	const validEscape = (a, b) => a === "\\" && b !== "\n" && b !== void 0;
	const startsIdent = (a = peek(), b = peek(1), c = peek(2)) => {
		if (a === "-") return b !== void 0 && (isNameStart(b) || b === "-") || validEscape(b, c);
		if (a !== void 0 && isNameStart(a)) return true;
		return validEscape(a, b);
	};
	const startsNumber = (a = peek(), b = peek(1), c = peek(2)) => {
		if (a === "+" || a === "-") return isDigit(b) || b === "." && isDigit(c);
		if (a === ".") return isDigit(b);
		return isDigit(a);
	};
	const escape = () => {
		const c = next();
		if (!isHex(c)) return c;
		let hex = c;
		while (hex.length < 6 && isHex(peek())) hex += next();
		if (isSpace(peek())) next();
		const code = parseInt(hex, 16);
		return code === 0 || code > MAX_CODE_POINT || code >= 55296 && code <= 57343 ? "�" : String.fromCodePoint(code);
	};
	const name = () => {
		let out = "";
		while (at < text.length) {
			const from = at;
			while (at < text.length && isName$1(text[at])) at += 1;
			out += text.slice(from, at);
			if (!validEscape(peek(), peek(1))) break;
			next();
			out += escape();
		}
		return out;
	};
	const numeric = (startLine) => {
		let raw = "";
		if (peek() === "+" || peek() === "-") raw += next();
		while (isDigit(peek())) raw += next();
		if (peek() === "." && isDigit(peek(1))) {
			raw += next();
			while (isDigit(peek())) raw += next();
		}
		if ((peek() === "e" || peek() === "E") && (isDigit(peek(1)) || (peek(1) === "+" || peek(1) === "-") && isDigit(peek(2)))) {
			raw += next();
			if (peek() === "+" || peek() === "-") raw += next();
			while (isDigit(peek())) raw += next();
		}
		const number = Number(raw);
		if (startsIdent()) {
			const unit = name().toLowerCase();
			return {
				type: "dimension",
				value: `${raw}${unit}`,
				number,
				unit,
				line: startLine
			};
		}
		if (peek() === "%") {
			next();
			return {
				type: "percentage",
				value: `${raw}%`,
				number,
				line: startLine
			};
		}
		return {
			type: "number",
			value: raw,
			number,
			line: startLine
		};
	};
	const string = (quote, startLine) => {
		let out = "";
		while (at < text.length) {
			const c = next();
			if (c === quote) return {
				type: "string",
				value: out,
				line: startLine
			};
			if (c === "\n") return {
				type: "bad-string",
				value: out,
				line: startLine
			};
			if (c === "\\") {
				if (at >= text.length) break;
				if (peek() === "\n") {
					next();
					continue;
				}
				out += escape();
			} else out += c;
		}
		return {
			type: "string",
			value: out,
			line: startLine
		};
	};
	const url = (startLine) => {
		while (isSpace(peek())) next();
		let out = "";
		while (at < text.length) {
			const c = next();
			if (c === ")") return {
				type: "url",
				value: out,
				line: startLine
			};
			if (isSpace(c)) {
				while (isSpace(peek())) next();
				if (peek() === ")") {
					next();
					return {
						type: "url",
						value: out,
						line: startLine
					};
				}
				break;
			}
			if (c === "\"" || c === "'" || c === "(") break;
			if (c === "\\") {
				if (validEscape(c, peek())) {
					out += escape();
					continue;
				}
				break;
			}
			out += c;
		}
		while (at < text.length && peek() !== ")") {
			if (peek() === "\\" && peek(1) !== void 0) next();
			next();
		}
		if (peek() === ")") next();
		return {
			type: "bad-url",
			value: "",
			line: startLine
		};
	};
	while (at < text.length) {
		const startLine = line;
		const c = peek();
		if (c === "/" && peek(1) === "*") {
			next();
			next();
			while (at < text.length && !(peek() === "*" && peek(1) === "/")) next();
			if (at < text.length) {
				next();
				next();
			}
			continue;
		}
		if (isSpace(c)) {
			while (isSpace(peek())) next();
			tokens.push({
				type: "space",
				value: " ",
				line: startLine
			});
			continue;
		}
		if (c === "\"" || c === "'") {
			next();
			tokens.push(string(c, startLine));
			continue;
		}
		if (c === "#") {
			next();
			if (at < text.length && (isName$1(peek()) || validEscape(peek(), peek(1)))) tokens.push({
				type: "hash",
				value: name(),
				line: startLine
			});
			else tokens.push({
				type: "delim",
				value: "#",
				line: startLine
			});
			continue;
		}
		if (startsNumber()) {
			tokens.push(numeric(startLine));
			continue;
		}
		if (startsIdent()) {
			const value = name();
			if (peek() === "(") {
				next();
				if (value.toLowerCase() === "url") {
					let look = 0;
					while (isSpace(peek(look))) look += 1;
					if (peek(look) !== "\"" && peek(look) !== "'") {
						tokens.push(url(startLine));
						continue;
					}
				}
				tokens.push({
					type: "function",
					value,
					line: startLine
				});
			} else tokens.push({
				type: "ident",
				value,
				line: startLine
			});
			continue;
		}
		if (c === "@") {
			next();
			if (startsIdent()) tokens.push({
				type: "at",
				value: name(),
				line: startLine
			});
			else tokens.push({
				type: "delim",
				value: "@",
				line: startLine
			});
			continue;
		}
		next();
		tokens.push({
			type: {
				":": "colon",
				";": "semicolon",
				",": "comma",
				"(": "(",
				")": ")",
				"[": "[",
				"]": "]",
				"{": "{",
				"}": "}"
			}[c] ?? "delim",
			value: c,
			line: startLine
		});
	}
	return tokens;
}
// src/theme/letters.ts
var GOOGLE_SANS = rustigExpressive.system["font-family"];
var before = (family) => `"${family} Variable", ${GOOGLE_SANS}`;
var LETTER_STACKS = Object.freeze({
	sans: GOOGLE_SANS,
	system: "system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", sans-serif",
	serif: "Georgia, \"Iowan Old Style\", \"Times New Roman\", serif",
	classic: before("Fraunces"),
	mono: before("JetBrains Mono"),
	sleek: before("Outfit"),
	legible: before("Atkinson Hyperlegible Next"),
	rounded: before("Nunito"),
	narrow: before("Oswald")
});
var ownFamily = (name) => `own-${name}`;
var read$3 = /* @__PURE__ */ new WeakMap();
function lettersInCss({ css }) {
	if (!css || css.version < 2) return [];
	if (!/asset:|\\/.test(css.text)) return [];
	const known = read$3.get(css);
	if (known) return known;
	const found = [];
	let reading = null;
	for (const { type, value } of tokenize(css.text)) {
		if (type === "space") continue;
		if (type === "ident" && reading === null) reading = value.toLowerCase() === "font-family" ? "name" : null;
		else if (reading === "name") reading = type === "colon" ? "letters" : null;
		else if (type === "semicolon" || type === "}") reading = null;
		else if (reading === "letters" && type === "string") found.push(...[assetName(value)].filter((name) => name !== null));
	}
	read$3.set(css, found);
	return found;
}
function withOwnLetters(tokens, system, inCss) {
	const named = (name, behind) => {
		const file = assetName(tokens[name] ?? "");
		return file === null ? null : { [name]: `"${ownFamily(file)}", ${behind}` };
	};
	const plain = system["font-family"] ?? GOOGLE_SANS;
	const text = named("--font-family", plain);
	const kept = text ? plain : tokens["--font-family"];
	const display = named("--font-display", system["font-display"] ?? kept);
	return text || display || inCss ? {
		...tokens,
		...text,
		...display,
		"--font-family-safe": kept,
		"--font-family-control": kept
	} : tokens;
}
// src/theme/spring.ts
var CALM$2 = "cubic-bezier(.34,.8,.34,1)";
var SEEN$2 = 1.02;
var FURTHEST = .34;
var REST = .004;
var MOST_POINTS = 21;
var MOST_SIGNS = 200;
var share$1 = (percent) => Number.isFinite(percent) ? Math.min(100, Math.max(0, percent)) / 100 : 0;
var short$1 = (value) => value.toFixed(3).replace(/\.?0+$/, "").replace(/^0\./, ".");
function springAt(past, speed) {
	if (past === 0) return (seconds) => 1 - Math.exp(-speed * seconds) * (1 + speed * seconds);
	const log = -Math.log(past);
	const ratio = log / Math.hypot(Math.PI, log);
	const [decay, swing] = [ratio * speed, Math.sqrt(1 - ratio * ratio) * speed];
	return (seconds) => 1 - Math.exp(-decay * seconds) * (Math.cos(swing * seconds) + decay / swing * Math.sin(swing * seconds));
}
function springCurve(bounce, damping) {
	const [loose, held] = [share$1(bounce), share$1(damping)];
	const at = springAt(FURTHEST * loose * (1 - held), 17 + 4 * loose - 5 * held);
	let ms = 1200;
	while (ms > 200 && Math.abs(at((ms - 1) / 1e3) - 1) < REST) ms -= 1;
	const values = Array.from({ length: 101 }, (_, i) => i === 0 ? 0 : i === 100 ? 1 : at(i / 100 * (ms / 1e3)));
	const furthest = values.indexOf(Math.max(...values));
	const kept = [.../* @__PURE__ */ new Set([
		0,
		furthest,
		100
	])].sort((a, b) => a - b);
	const text = () => `linear(${kept.map((i) => i === 0 || i === 100 ? short$1(values[i]) : `${short$1(values[i])} ${i}%`).join(",")})`;
	let curve = text();
	while (kept.length < MOST_POINTS) {
		let [worst, off] = [0, .001];
		for (let k = 0; k + 1 < kept.length; k += 1) {
			const [from, to] = [kept[k], kept[k + 1]];
			for (let i = from + 1; i < to; i += 1) {
				const own = Math.abs(values[i] - (values[from] + (values[to] - values[from]) * (i - from) / (to - from)));
				if (own > off) [worst, off] = [i, own];
			}
		}
		if (worst === 0) break;
		kept.push(worst);
		kept.sort((a, b) => a - b);
		const longer = text();
		if (longer.length > MOST_SIGNS) break;
		curve = longer;
	}
	return {
		ms,
		curve,
		plain: Number(values[furthest].toFixed(3)) > SEEN$2 ? rustigExpressive.system["easing-spatial"] : CALM$2
	};
}
var knowsLinear = () => typeof CSS !== "undefined" && typeof CSS?.supports === "function" && CSS.supports("transition-timing-function", "linear(0, 1)");
// src/theme/knobs.ts
var SHAPES$2 = {
	"square": {
		"shape-xs": "2px",
		"shape-sm": "2px",
		"shape-md": "4px",
		"shape-lg": "4px",
		"shape-xl": "6px",
		"shape-2xl": "8px",
		"shape-full": "8px"
	},
	"slight": {
		"shape-xs": "2px",
		"shape-sm": "4px",
		"shape-md": "8px",
		"shape-lg": "10px",
		"shape-xl": "12px",
		"shape-2xl": "16px",
		"shape-full": "999px"
	},
	"round": {
		"shape-xs": "4px",
		"shape-sm": "8px",
		"shape-md": "12px",
		"shape-lg": "16px",
		"shape-xl": "20px",
		"shape-2xl": "28px",
		"shape-full": "999px"
	},
	"very-round": {
		"shape-xs": "6px",
		"shape-sm": "12px",
		"shape-md": "16px",
		"shape-lg": "24px",
		"shape-xl": "28px",
		"shape-2xl": "36px",
		"shape-full": "999px"
	}
};
var SCHEMES = {
	grey: "monochrome",
	soft: "neutral",
	normal: "tonalSpot",
	vivid: "vibrant"
};
var CONTRASTS = {
	normal: 0,
	high: .5,
	highest: 1
};
var SEE_THROUGH = {
	"section-bg": "color-mix(in srgb, var(--c-surface) 46%, transparent)",
	"section-hero-bg": "color-mix(in srgb, var(--c-primary-container) 70%, transparent)",
	"tile-bg": "color-mix(in srgb, var(--c-surface-container-high) 42%, transparent)",
	"tile-icon-bg": "color-mix(in srgb, var(--c-surface) 72%, transparent)",
	"tile-cell-bg": "color-mix(in srgb, var(--c-surface) 60%, transparent)",
	"chip-bg": "color-mix(in srgb, var(--c-surface) 66%, transparent)"
};
var OUTLINED = {
	"section-outline": "var(--c-on-surface)",
	"section-outline-width": "2px",
	"tile-outline": "var(--c-on-surface)",
	"tile-outline-width": "2px"
};
var GRADIENT = "linear-gradient(160deg, var(--c-primary-container), var(--c-tertiary-container) 55%, var(--c-secondary-container))";
function knobSystem(knobs) {
	const values = {};
	if (knobs.roundness !== RUSTIG_KNOBS.roundness) Object.assign(values, SHAPES$2[knobs.roundness]);
	if (knobs.letter !== RUSTIG_KNOBS.letter) values["font-family"] = LETTER_STACKS[knobs.letter];
	if (knobs.weight !== RUSTIG_KNOBS.weight) {
		values["weight-strong"] = String(knobs.weight);
		values["weight-medium"] = String(knobs.weight - 100);
	}
	return values;
}
function knobComponents(knobs) {
	const values = {};
	if (knobs.roundness !== RUSTIG_KNOBS.roundness) values["tile-radius-pressed"] = "var(--shape-lg)";
	if (knobs.surfaces === "see-through") Object.assign(values, SEE_THROUGH);
	if (knobs.surfaces === "outlined") Object.assign(values, OUTLINED);
	if (knobs.background === "gradient") values["page-bg"] = GRADIENT;
	return values;
}
var CALM$1 = {
	ms: 350,
	curve: "cubic-bezier(.34,.8,.34,1)"
};
function motionSystem(motion) {
	if (motion === "none") return {
		"motion-spatial": "0ms",
		"motion-effects": "0ms",
		"duration-spatial": "0ms"
	};
	const spring = motion === "calm" ? null : springCurve(motion.bounce, motion.damping);
	const { ms, curve } = spring ? {
		ms: spring.ms,
		curve: knowsLinear() ? spring.curve : spring.plain
	} : CALM$1;
	return {
		"motion-spatial": `${ms}ms ${curve}`,
		"motion-effects": rustigExpressive.system["motion-effects"],
		"easing-spatial": curve,
		"duration-spatial": `${ms}ms`
	};
}
function pickSystem({ letter, display, iconShape: { off, on }, motion }) {
	return {
		...letter && { "font-family": LETTER_STACKS[letter] },
		...display && { "font-display": LETTER_STACKS[display] },
		...off && "shape" in off && { "shape-icon-off": shapeText(off.shape) },
		...on && "shape" in on && {
			"shape-icon-on": shapeText(on.shape),
			"shape-icon-still": shapeText(on.shape)
		},
		...motion && motionSystem(motion)
	};
}
// src/theme/values/kinds.ts
var SETTABLE_ROLES = Object.freeze([...COLOR_ROLES, ...EXTRA_ROLES].filter((role) => !/(^|-)error/.test(role)));
var ROLE_SET = new Set(SETTABLE_ROLES);
var SHAPE_SET = /* @__PURE__ */ new Set([
	"shape-xs",
	"shape-sm",
	"shape-md",
	"shape-lg",
	"shape-xl",
	"shape-2xl",
	"shape-full"
]);
var CURVES = Object.freeze([
	"linear",
	"ease",
	"ease-in",
	"ease-out",
	"ease-in-out",
	"cubic-bezier(.38,1.21,.22,1)",
	"cubic-bezier(.34,.8,.34,1)"
]);
var NUMBER$6 = /^-?(?:\d{1,5}(?:\.\d{1,4})?|\.\d{1,4})$/;
function readNumber(text) {
	if (!NUMBER$6.test(text)) return null;
	const value = Number(text);
	return Number.isFinite(value) ? value : null;
}
var write$1 = (value) => String(Math.round(value * 1e4) / 1e4);
var within$3 = (value, min, max) => value >= min && value <= max;
function hex$1(text) {
	const lower = text.toLowerCase();
	return /^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/.test(lower) ? lower : null;
}
function plainColour(text) {
	const own = hex$1(text);
	if (own) return own;
	if (text === "transparent") return "transparent";
	if (/^currentcolor$/i.test(text)) return "currentColor";
	const role = /^var\(--c-([a-z-]+)\)$/.exec(text);
	return role && ROLE_SET.has(role[1]) ? `var(--c-${role[1]})` : null;
}
function mixSide(text) {
	const match = /^(.+?)(?:\s+(-?[\d.]+)%)?$/.exec(text.trim());
	if (!match) return null;
	const colour = plainColour(match[1].trim());
	if (!colour) return null;
	if (match[2] === void 0) return {
		colour,
		share: null
	};
	const share = readNumber(match[2]);
	return share !== null && within$3(share, 0, 100) ? {
		colour,
		share
	} : null;
}
function splitTop(text) {
	const parts = [];
	let depth = 0;
	let start = 0;
	for (let at = 0; at < text.length; at += 1) {
		const char = text[at];
		if (char === "(") depth += 1;
		else if (char === ")") depth -= 1;
		else if (char === "," && depth === 0) {
			parts.push(text.slice(start, at));
			start = at + 1;
		}
		if (depth < 0) return [];
	}
	parts.push(text.slice(start));
	return depth === 0 ? parts : [];
}
function checkColour(text) {
	const plain = plainColour(text);
	if (plain) return plain;
	if (!text.startsWith("color-mix(in srgb,") || !text.endsWith(")")) return null;
	const sides = splitTop(text.slice(18, -1));
	if (sides.length !== 2) return null;
	const mixed = [
		"",
		sides[0],
		sides[1]
	];
	const first = mixSide(mixed[1]);
	const second = mixSide(mixed[2]);
	if (!first || !second) return null;
	const side = (part) => part.share === null ? part.colour : `${part.colour} ${write$1(part.share)}%`;
	return `color-mix(in srgb, ${side(first)}, ${side(second)})`;
}
function checkSize(text, unit, min, max) {
	if (!text.endsWith(unit)) return null;
	const value = readNumber(text.slice(0, -unit.length));
	if (value === null || !within$3(value, min, max)) return null;
	return value === 0 ? `0${unit}` : `${write$1(value)}${unit}`;
}
var [LOWEST, HIGHEST] = [-.5, 1.5];
var MOST_NUMBERS = 40;
var fileOf = (text) => {
	const name = assetName(text);
	return name === null ? null : `asset:${name}`;
};
var hasPoints = (text) => /\blinear\(/i.test(text);
function checkPoints(text) {
	const stops = /^linear\((.*)\)$/i.exec(text)?.[1].split(",").map((stop) => stop.trim().split(" ")) ?? [];
	if (stops.length < 2 || stops.flat().length > MOST_NUMBERS) return null;
	let last = 0;
	const written = stops.map(([far, at, ...more]) => {
		const [value, share] = [readNumber(far), at === void 0 ? last : at.endsWith("%") ? readNumber(at.slice(0, -1)) : null];
		if (value === null || share === null || more.length > 0 || !within$3(value, LOWEST, HIGHEST) || !within$3(share, last, 100)) return null;
		last = share;
		return [value, ...at === void 0 ? [] : [share]].map((number) => write$1(number).replace(/^(-?)0\./, "$1.")).join(" ") + (at === void 0 ? "" : "%");
	});
	return written.includes(null) ? null : `linear(${written.join(",")})`;
}
function checkTime(text, least, max, points) {
	const match = /^(\S+?)(ms|s)(?:\s+(.+))?$/.exec(text);
	if (!match) return null;
	const value = readNumber(match[1]);
	if (value === null) return null;
	if (!within$3(match[2] === "s" ? value * 1e3 : value, least, max)) return null;
	const time = `${write$1(value)}${match[2]}`;
	if (match[3] === void 0) return time;
	const plain = match[3].replace(/\s+/g, "");
	const curve = CURVES.includes(plain) ? plain : points ? checkPoints(match[3]) : null;
	return curve === null ? null : `${time} ${curve}`;
}
function checkValue(kind, raw) {
	if (kind.kind === "fixed") return null;
	const text = raw.trim().replace(/\s+/g, " ");
	if (text.length === 0 || text.length > 200) return null;
	if (kind.also.includes(text)) return text;
	switch (kind.kind) {
		case "colour":
			if (!kind.plain) return checkColour(text);
			return hex$1(text) ?? (text === "transparent" ? text : null);
		case "size": return checkSize(text, kind.unit, kind.min, kind.max);
		case "sizes": {
			const parts = text.split(" ");
			if (parts.length < 1 || parts.length > 2) return null;
			const both = parts.map((part) => checkSize(part, kind.unit, kind.min, kind.max));
			return both.every((part) => part !== null) ? both.join(" ") : null;
		}
		case "corner": {
			const shape = /^var\(--([a-z0-9-]+)\)$/.exec(text);
			if (shape) return SHAPE_SET.has(shape[1]) ? `var(--${shape[1]})` : null;
			return checkSize(text, "px", kind.min, kind.max);
		}
		case "number": {
			const value = readNumber(text);
			return value !== null && within$3(value, kind.min, kind.max) ? write$1(value) : null;
		}
		case "time": return checkTime(text, kind.least ?? 0, kind.max, kind.points === true);
		case "weight": {
			const value = readNumber(text);
			return value !== null && Number.isInteger(value) && value % 100 === 0 && within$3(value, 100, 900) ? String(value) : null;
		}
		case "asset":
		case "letter": return fileOf(text);
		case "choice": return kind.points ? checkPoints(text) : null;
	}
}
// src/theme/values/catalogue.ts
var roleName = (role) => `c-${role}`;
function rustigValues() {
	const values = {};
	for (const role of SETTABLE_ROLES) values[roleName(role)] = null;
	Object.assign(values, rustigExpressive.system, rustigExpressive.density.comfortable, rustigExpressive.components);
	for (const name of Object.keys(SHAPE_TOKENS)) values[name.slice(2)] = SHAPE_TOKENS[name];
	return values;
}
function builtInTexts() {
	const texts = /* @__PURE__ */ new Map();
	const add = (values) => {
		for (const [name, value] of Object.entries(values)) {
			if (!texts.has(name)) texts.set(name, /* @__PURE__ */ new Set());
			texts.get(name).add(value);
		}
	};
	add(rustigExpressive.system);
	add(rustigExpressive.components);
	for (const density of Object.values(rustigExpressive.density)) add(density);
	for (const components of Object.values(BASE_COMPONENTS)) add(components);
	add({ ...LEEG_SYSTEM });
	add({ ...LEEG_COMPONENTS });
	const knobNames = Object.keys(KNOB_VALUES);
	const base = {
		roundness: "round",
		strength: "normal",
		contrast: "normal",
		letter: "sans",
		weight: 600,
		surfaces: "solid",
		background: "plain"
	};
	for (const knob of knobNames) for (const value of KNOB_VALUES[knob]) {
		const knobs = {
			...base,
			[knob]: value
		};
		add(knobSystem(knobs));
		add(knobComponents(knobs));
	}
	return texts;
}
var FIXED = { kind: "fixed" };
function colourLike(value, values, depth = 0) {
	if (depth > 6) return false;
	if (checkColour(value) !== null || value.startsWith("color-mix(")) return true;
	const reference = /^var\(--([a-z0-9-]+)\)$/.exec(value);
	if (!reference) return false;
	if (reference[1].startsWith("c-")) return true;
	const next = values[reference[1]];
	return typeof next === "string" && colourLike(next, values, depth + 1);
}
var PLAN_LETTERS = /^plan-(?:room-)?name-size$/;
var PLAN_MARKS = [
	[/^plan-icon(?:-|$)/, 20],
	[/^plan-dot(?:-small|-large)?$/, 8],
	[/^plan-strip$/, 2]
];
var ROUND_MS$1 = 334;
function range(name, unit, value) {
	if (name === "box-state-inset") return [0, 50];
	if (name.startsWith("plan-height")) return [30, 100];
	const least = name.startsWith("block-text-") || PLAN_LETTERS.test(name) ? 12 : name.startsWith("dial-size-") ? 56 : PLAN_MARKS.find(([mark]) => mark.test(name))?.[1] ?? null;
	if (least !== null) return [least, value * 4];
	if (unit === "%" || unit === "vw" || unit === "dvh") return [0, 100];
	if (unit === "number") {
		if (name === "hero-wave-scale") return [0, 2];
		if (/scale/.test(name)) return [.8, 1.25];
		if (/opacity|disabled-content|stale/.test(name)) return [.1, 1];
		if (/^plan-(?:glow-strength|area-(?:least|most)$)/.test(name)) return [0, 1];
		if (/-line$/.test(name)) return [.6, 2.5];
	}
	const floor = unit === "px" ? 64 : 1;
	const reach = Math.min(Math.max(Math.abs(value) * 4, floor), 4e3);
	return value < 0 ? [-reach, reach] : [0, reach];
}
var SIZE$3 = /^(-?[\d.]+)(px|em|%|vw|dvh)$/;
var NUMBER$5 = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/;
function kindOf(name, value, also, values) {
	if (isProtectedName(`--${name}`)) return FIXED;
	if (name.startsWith("c-")) return SETTABLE_ROLES.includes(name.slice(2)) ? {
		kind: "colour",
		also,
		plain: true
	} : FIXED;
	if (value === null || `--${name}` in SHAPE_TOKENS) return FIXED;
	if (/var\(--density-|calc\(|min\(|max\(/.test(value)) return FIXED;
	if (name === "page-photo") return {
		kind: "asset",
		also
	};
	if (name === "page-veil") return {
		kind: "size",
		unit: "%",
		min: 0,
		max: 90,
		also
	};
	if (name === "font-family" || name === "font-display") return {
		kind: "letter",
		also
	};
	if (name.startsWith("easing-")) return {
		kind: "choice",
		...name === "easing-spatial" ? { points: true } : {},
		also: [.../* @__PURE__ */ new Set([...also, ...CURVES])]
	};
	if (name.startsWith("weight-")) return {
		kind: "weight",
		also
	};
	if (colourLike(value, values)) return {
		kind: "colour",
		also
	};
	const step = /^block-(?:text|gap|icon)-/.test(name) || PLAN_LETTERS.test(name) ? /^var\(--([a-z0-9-]+)\)$/.exec(value) : null;
	if (step) return kindOf(name, values[step[1]] ?? null, also, values);
	if (/gradient\(|^\d+px \d+px /.test(value)) return {
		kind: "choice",
		also
	};
	if (/radius/.test(name) && name !== "plan-glow-radius" && (/^var\(--shape-/.test(value) || /^\d+px$/.test(value))) return {
		kind: "corner",
		min: 0,
		max: 999,
		also
	};
	if (/^[\d.]+m?s(?:\s|$)/.test(value)) return {
		kind: "time",
		...name === "plan-pulse" ? { least: ROUND_MS$1 } : {},
		...name === "motion-spatial" ? { points: true } : {},
		max: 1e4,
		also
	};
	const size = SIZE$3.exec(value);
	const paired = also.find((text) => text.split(" ").length === 2 && text.split(" ").every((part) => SIZE$3.test(part)));
	if (size && paired) {
		const [min, max] = range(name, size[2], Math.max(Number(size[1]), ...paired.split(" ").map((part) => Number(SIZE$3.exec(part)[1]))));
		return {
			kind: "sizes",
			unit: size[2],
			min,
			max,
			also
		};
	}
	if (size) {
		const [min, max] = range(name, size[2], Number(size[1]));
		return {
			kind: "size",
			unit: size[2],
			min,
			max,
			also
		};
	}
	const pair = value.split(" ");
	if (pair.length === 2 && pair.every((part) => SIZE$3.test(part)) && SIZE$3.exec(pair[0])[2] === SIZE$3.exec(pair[1])[2]) {
		const unit = SIZE$3.exec(pair[0])[2];
		const [min, max] = range(name, unit, Math.max(...pair.map((part) => Number(SIZE$3.exec(part)[1]))));
		return {
			kind: "sizes",
			unit,
			min,
			max,
			also
		};
	}
	if (NUMBER$5.test(value)) {
		const [min, max] = range(name, "number", Number(value));
		return {
			kind: "number",
			min,
			max,
			also
		};
	}
	return FIXED;
}
function groupOf(name) {
	return [
		[/^c-/, "colour"],
		[/^shape-/, "shape"],
		[/^(font-|weight-|type-|tracking-)/, "letter"],
		[/^(density-|space-)/, "space"],
		[/^section-hero-|^hero-/, "hero"],
		[/^section-/, "sections"],
		[/^(tile-|tank-|dimmer-|room-card-|box-|list-|block-|dial-|ring-)/, "tiles"],
		[/^slider-/, "sliders"],
		[/^(page-|photo-|rail-|nav-bar-|header-|chip-|edit-bar-)/, "bar"],
		[/^(control-|flow-|button-|icon-button-|field-|switch-|choice-|swatch-|radio-)/, "buttons"],
		[/^(sheet-|dialog-|popup-|files-|veil-|album-|snackbar-|banner-|note-|top-|style-|pack-|live-|corner-|full-alarm-|point-at-|code-|workbench-)/, "sheets"],
		[/^chart-/, "charts"],
		[/^plan-/, "plan"],
		[/^(rest-|frame-)/, "rest"],
		[/^(motion-|living-|easing-|duration-|press-|focus-|state-)/, "motion"]
	].find(([rule]) => rule.test(name))?.[1] ?? "other";
}
var LISTED$1 = {
	...Object.fromEntries(SETTABLE_ROLES.map((role) => [roleName(role), ["colour", `c-${role}`]])),
	"font-family": ["letter", "family"],
	"font-display": ["letter", "display"],
	"weight-regular": ["letter", "regular"],
	"weight-medium": ["letter", "medium"],
	"weight-strong": ["letter", "strong"],
	"type-hero-size": ["letter", "hero"],
	"type-greeting-size": ["letter", "greeting"],
	"type-value-size": ["letter", "value"],
	"type-title-size": ["letter", "title"],
	"type-body-l-size": ["letter", "body"],
	"type-label-m-size": ["letter", "label"],
	"shape-xs": ["shape", "xs"],
	"shape-sm": ["shape", "sm"],
	"shape-md": ["shape", "md"],
	"shape-lg": ["shape", "lg"],
	"shape-xl": ["shape", "xl"],
	"shape-2xl": ["shape", "2xl"],
	"shape-full": ["shape", "full"],
	"motion-spatial": ["motion", "spatial"],
	"motion-effects": ["motion", "effects"],
	"press-scale": ["motion", "press"],
	"focus-width": ["focus", "width"],
	"focus-color": ["focus", "colour"],
	...Object.fromEntries(Object.keys(rustigExpressive.density.comfortable).map((name) => [name, ["space", name.slice(8)]])),
	"page-bg": ["page", "bg"],
	"page-fg": ["page", "fg"],
	"page-max-width": ["page", "max-width"],
	"page-photo": ["page", "photo"],
	"page-veil": ["page", "veil"],
	"rail-indicator-bg": ["rail", "indicator"],
	"rail-item-fg": ["rail", "fg"],
	"nav-bar-bg": ["navbar", "bg"],
	"chip-bg": ["chip", "bg"],
	"chip-fg": ["chip", "fg"],
	"chip-radius": ["chip", "radius"],
	"section-bg": ["section", "bg"],
	"section-fg": ["section", "fg"],
	"section-radius": ["section", "radius"],
	"section-outline": ["section", "outline"],
	"section-outline-width": ["section", "outline-width"],
	"section-hero-bg": ["hero", "bg"],
	"section-hero-fg": ["hero", "fg"],
	"hero-wave-fg": ["hero", "line"],
	"hero-wave-track": ["hero", "track"],
	"hero-stat-bg": ["hero-stat", "bg"],
	"hero-stat-radius": ["hero-stat", "radius"],
	"tile-bg": ["tile", "bg"],
	"tile-fg": ["tile", "fg"],
	"tile-state-fg": ["tile", "state"],
	"tile-radius": ["tile", "radius"],
	"tile-outline": ["tile", "outline"],
	"tile-outline-width": ["tile", "outline-width"],
	"tile-on-bg": ["tile-on", "bg"],
	"tile-on-fg": ["tile-on", "fg"],
	"tile-on-slider-fill": ["tile-on", "fill"],
	"tile-on-slider-track": ["tile-on", "track"],
	"tile-icon-bg": ["tile-icon", "bg"],
	"tile-icon-fg": ["tile-icon", "fg"],
	"tile-icon-on-bg": ["tile-icon-on", "bg"],
	"tile-icon-on-fg": ["tile-icon-on", "fg"],
	"box-state-inset": ["box-state", "inset"],
	"tile-cell-bg": ["tile-cell", "bg"],
	"tank-fill": ["tank", "fill"],
	"tank-track": ["tank", "track"],
	"dimmer-bg": ["dimmer", "bg"],
	"dimmer-fill": ["dimmer", "fill"],
	"slider-fill": ["slider", "fill"],
	"slider-track": ["slider", "track"],
	"slider-radius": ["slider", "radius"],
	"slider-off-fill": ["slider-off", "fill"],
	"slider-off-track": ["slider-off", "track"],
	"control-bg": ["control", "bg"],
	"control-radius": ["control", "radius"],
	"control-main-bg": ["control-main", "bg"],
	"control-main-fg": ["control-main", "fg"],
	"flow-bg": ["flow", "bg"],
	"flow-fg": ["flow", "fg"],
	"flow-radius": ["flow", "radius"],
	"button-radius": ["button", "radius"],
	"button-filled-bg": ["button-filled", "bg"],
	"button-filled-fg": ["button-filled", "fg"],
	"button-tonal-bg": ["button-tonal", "bg"],
	"button-tonal-fg": ["button-tonal", "fg"],
	"button-text-fg": ["button-text", "fg"],
	"field-bg": ["field", "bg"],
	"field-fg": ["field", "fg"],
	"field-radius": ["field", "radius"],
	"field-focus": ["field", "focus"],
	"switch-on-bg": ["switch-on", "bg"],
	"switch-on-thumb": ["switch-on", "thumb"],
	"switch-off-bg": ["switch-off", "bg"],
	"switch-off-thumb": ["switch-off", "thumb"],
	"choice-bg": ["choice", "bg"],
	"choice-fg": ["choice", "fg"],
	"choice-on-bg": ["choice-on", "bg"],
	"choice-on-fg": ["choice-on", "fg"],
	"sheet-bg": ["sheet", "bg"],
	"sheet-fg": ["sheet", "fg"],
	"sheet-radius": ["sheet", "radius"],
	"sheet-row-bg": ["sheet-row", "bg"],
	"dialog-bg": ["dialog", "bg"],
	"dialog-radius": ["dialog", "radius"],
	"snackbar-bg": ["snackbar", "bg"],
	"snackbar-fg": ["snackbar", "fg"],
	"banner-ok-bg": ["banner-ok", "bg"],
	"banner-ok-fg": ["banner-ok", "fg"],
	"note-bg": ["note", "bg"],
	"note-fg": ["note", "fg"],
	"chart-line": ["chart", "line"],
	"chart-line-2": ["chart", "line-2"],
	"chart-area": ["chart", "area"],
	"chart-tip-bg": ["chart-tip", "bg"],
	"chart-tip-fg": ["chart-tip", "fg"],
	"rest-bg": ["rest", "bg"],
	"rest-fg": ["rest", "fg"],
	"rest-accent": ["rest", "accent"],
	"edit-bar-bg": ["edit-bar", "bg"],
	"edit-bar-fg": ["edit-bar", "fg"]
};
function build() {
	const values = rustigValues();
	const texts = builtInTexts();
	const textsOf = (name) => [...texts.get(name) ?? []];
	return Object.freeze(Object.entries(values).map(([name, value]) => {
		const also = Object.freeze(name === "font-display" ? [...textsOf(name), ...textsOf("font-family")] : textsOf(name));
		const words = LISTED$1[name];
		const kind = kindOf(name, value, also, values);
		const listed = words !== void 0 && kind.kind !== "fixed";
		return Object.freeze({
			name,
			kind,
			group: groupOf(name),
			listed,
			...listed ? { words } : {}
		});
	}));
}
var CATALOGUE = build();
var BY_NAME = new Map(CATALOGUE.map((entry) => [entry.name, entry]));
var entryOf = (name) => BY_NAME.get(name);
var LISTED_NAMES = Object.freeze(Object.keys(LISTED$1).filter((name) => BY_NAME.get(name)?.listed));
// src/theme/live-file.ts
var LIVE_MOMENTS = {
	sky: [
		"night",
		"morning",
		"day",
		"evening"
	],
	weather: [
		"sun",
		"partly",
		"cloud",
		"rain",
		"snow",
		"storm",
		"fog"
	],
	season: [
		"spring",
		"summer",
		"autumn",
		"winter"
	],
	value: ["low", "high"],
	lamp: []
};
var LIVE_LIMITS = {
	values: 24,
	moments: 8,
	docBytes: 262144
};
var VALUE_LENGTH = 200;
var PROP = /^[A-Za-z][\w-]*(?:\.[\w-]+)*$/;
var PROP_LENGTH = 64;
var NET = "net";
var isRecord$4 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var own$1 = (record, key) => Object.hasOwn(record, key) ? record[key] : void 0;
var mayFollow = (name) => !isProtectedName(`--${name}`) && !DASHBOARD_ROLES.has(`--${name}`) && entryOf(name)?.kind.kind === "colour";
function listOf$1(text) {
	const parts = [""];
	let depth = 0;
	for (const char of text) {
		if (char === "," && depth === 0) {
			parts.push("");
			continue;
		}
		if (char === "(") depth += 1;
		if (char === ")") depth -= 1;
		if (depth < 0) return null;
		parts[parts.length - 1] += char;
	}
	return depth === 0 ? parts.map((part) => part.trim()) : null;
}
function checkGradient(text) {
	const inside = /^linear-gradient\((.*)\)$/.exec(text)?.[1];
	const [turn, ...stops] = (inside === void 0 ? null : listOf$1(inside)) ?? [""];
	const degrees = /^(\d{1,3})deg$/.exec(turn)?.[1];
	if (degrees === void 0 || Number(degrees) > 360 || stops.length < 2 || stops.length > 4) return null;
	const written = stops.map((stop) => {
		const [, colour, at] = /^(.*?)(?: (\d{1,3})%)?$/.exec(stop);
		const checked = checkColour(colour);
		if (checked === null || Number(at ?? 0) > 100) return null;
		return at === void 0 ? checked : `${checked} ${Number(at)}%`;
	});
	return written.includes(null) ? null : `linear-gradient(${Number(degrees)}deg, ${written.join(", ")})`;
}
function checkLiveValue(name, raw) {
	const text = raw.trim().replace(/\s+/g, " ");
	if (!mayFollow(name) || text.length > VALUE_LENGTH) return null;
	const kind = entryOf(name).kind;
	if (kind.plain) return checkValue(entryOf(name).kind, text);
	return checkColour(text) ?? (kind.also.some((other) => other.startsWith("linear-gradient(")) ? checkGradient(text) : null);
}
var checkSeed = (raw) => isValidSeed(raw) ? raw.toLowerCase() : null;
var isSource = (source) => typeof source === "string" && Object.hasOwn(LIVE_MOMENTS, source);
var isProp = (prop) => typeof prop === "string" && prop.length <= PROP_LENGTH && PROP.test(prop) && !(prop in {});
function needsOf(source, raw) {
	if (source !== "lamp" && source !== "value") return {};
	const [slot, prop, from, to] = [
		"slot",
		"prop",
		"from",
		"to"
	].map((key) => own$1(raw, key));
	const place = typeof slot === "string" && slotNameProblem(slot) === null ? { slot } : null;
	if (source === "lamp") return place;
	if (!isProp(prop) || typeof from !== "number" || typeof to !== "number" || !Number.isFinite(from) || !Number.isFinite(to) || from === to) return null;
	return prop === NET ? {
		prop,
		from,
		to
	} : place && {
		...place,
		prop,
		from,
		to
	};
}
function readValue$2(raw, at, check, dropped) {
	const source = isRecord$4(raw) ? own$1(raw, "source") : void 0;
	if (!isRecord$4(raw) || !isSource(source)) return null;
	const needs = needsOf(source, raw);
	if (!needs) return null;
	const moments = LIVE_MOMENTS[source];
	const given = own$1(raw, "colours");
	const colours = Object.entries(isRecord$4(given) ? given : {}).flatMap(([moment, text], i) => {
		const checked = i < LIVE_LIMITS.moments && moments.includes(moment) && typeof text === "string" ? check(text) : null;
		if (checked === null) dropped.push(`${at}.${moment}`);
		return checked === null ? [] : [[moment, checked]];
	});
	return {
		source,
		colours: Object.fromEntries(colours),
		...needs
	};
}
function readLive(raw, dropped = []) {
	if (raw === void 0) return void 0;
	if (!isRecord$4(raw)) {
		dropped.push("live");
		return;
	}
	let count = 0;
	const take = (value, at, check) => {
		const read = check === null || count >= LIVE_LIMITS.values ? null : readValue$2(value, at, check, dropped);
		if (read === null) dropped.push(at);
		else count += 1;
		return read;
	};
	const live = {};
	const seed = own$1(raw, "seed");
	if (seed !== void 0) {
		const read = take(seed, "live.seed", checkSeed);
		if (read) live.seed = read;
	}
	for (const layer of VALUE_LAYERS) {
		const values = own$1(raw, layer);
		if (values === void 0) continue;
		if (!isRecord$4(values)) {
			dropped.push(`live.${layer}`);
			continue;
		}
		const kept = Object.entries(values).flatMap(([name, value]) => {
			const read = take(value, `live.${layer}.${name}`, mayFollow(name) ? (text) => checkLiveValue(name, text) : null);
			return read ? [[name, read]] : [];
		});
		if (kept.length > 0) live[layer] = Object.fromEntries(kept);
	}
	dropped.push(...Object.keys(raw).filter((key) => key !== "seed" && !VALUE_LAYERS.includes(key)).map((key) => `live.${key}`));
	return Object.keys(live).length > 0 ? live : void 0;
}
var valuesOf$2 = (live) => live ? [...live.seed ? [live.seed] : [], ...VALUE_LAYERS.flatMap((layer) => Object.values(live[layer] ?? {}))] : [];
var liveCount = (live) => valuesOf$2(live).length;
function liveSlots(live) {
	const places = /* @__PURE__ */ new Map();
	for (const { source, slot } of valuesOf$2(live)) if (slot !== void 0 && (source === "lamp" || !places.has(slot))) places.set(slot, source === "lamp" ? "lamp" : "number");
	return [...places].map(([name, what]) => ({
		name,
		for: what
	}));
}
Object.freeze({
	source: "sky",
	colours: Object.freeze({
		night: "#2b4c8c",
		morning: "#e08a4f",
		evening: "#a4588c"
	})
});
// src/theme/oklab.ts
var toLinear = (v) => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
var fromLinear = (v) => v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055;
var channels = (hex) => [
	1,
	3,
	5
].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
function labOf$1(hex) {
	const [r, g, b] = channels(hex).map(toLinear);
	const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b);
	const m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b);
	const s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
	return [
		.2104542553 * l + .793617785 * m - .0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + .4505937099 * s,
		.0259040371 * l + .7827717662 * m - .808675766 * s
	];
}
function hexOf$1([light, a, b]) {
	const l = (light + .3963377774 * a + .2158037573 * b) ** 3;
	const m = (light - .1055613458 * a - .0638541728 * b) ** 3;
	const s = (light - .0894841775 * a - 1.291485548 * b) ** 3;
	return `#${[
		4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
		-.0041960863 * l - .7034186147 * m + 1.707614701 * s
	].map((v) => Math.round(fromLinear(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, "0")).join("")}`;
}
function blend(parts) {
	const some = parts.filter(([, share]) => share > 1e-9);
	if (some.every(([hex]) => hex.toLowerCase() === some[0][0].toLowerCase())) return some[0][0].toLowerCase();
	const labs = some.map(([hex, share]) => labOf$1(hex).map((v) => v * share));
	return hexOf$1([
		0,
		1,
		2
	].map((i) => labs.reduce((sum, lab) => sum + lab[i], 0)));
}
var mixOklab = (from, to, share) => blend([[from, 1 - share], [to, share]]);
function faded(hex, share, lightness = 1) {
	if (share <= 0) return hex.toLowerCase();
	const [light, a, b] = labOf$1(hex);
	return hexOf$1([
		light * (1 - share + share * lightness),
		a * (1 - share),
		b * (1 - share)
	]);
}
// src/theme/own-values.ts
var SYSTEM = new Set(Object.keys(rustigExpressive.system));
var empty = () => ({
	roles: {},
	system: {},
	density: {},
	components: {}
});
function ownLayers(values, mode) {
	const layers = empty();
	if (values === void 0) return layers;
	const merged = {
		...values.both,
		...values[mode]
	};
	for (const [name, raw] of Object.entries(merged)) {
		const entry = entryOf(name);
		if (entry === void 0) continue;
		const value = checkValue(entry.kind, raw);
		if (value === null || hasPoints(value) && !knowsLinear()) continue;
		const layer = name.startsWith("c-") ? "roles" : name.startsWith("density-") ? "density" : SYSTEM.has(name) ? "system" : "components";
		layers[layer][`--${name}`] = value;
	}
	return layers;
}
// src/theme/signals.ts
var SIGNALS$1 = ["--tile-alert-bg", "--tile-warn-bg"];
var LEAST$1 = .027;
var OF_OWN = .38;
var labs = (grounds) => grounds.map(({ r, g, b }) => labOf$1(`#${[
	r,
	g,
	b
].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")}`));
var under = (tokens, tile) => labs(groundsOf(tokens, [
	tile,
	"--section-bg",
	"--page-bg"
]) ?? []);
function clearOfSignals(tokens, tiles) {
	const signals = SIGNALS$1.map((name) => under(tokens, name));
	return tiles.flatMap((tile) => {
		const own = under(tokens, tile);
		return signals.map((signal) => Math.min(...signal.flatMap(([light, a, b]) => {
			const asked = Math.max(LEAST$1, OF_OWN * Math.hypot(a, b));
			return own.map((ground) => Math.hypot(ground[0] - light, ground[1] - a, ground[2] - b) / asked);
		})));
	});
}
// src/theme/css/panes.ts
var PANES = /::part\([^)]*(?<![\w-])(?:tile|section|section-title|section-count|hero|chip|header|rail)(?![\w-])/i;
var PAGE$4 = /::part\([^)]*(?<![\w-])page(?![\w-])/i;
var CLEAR$1 = String.raw`\s*:[^;]*(?:\btransparent\b|\bnone\b|\b(?:rgb|hsl)a\(|\/\s*[\d.]|#(?:[\da-f]{4}|[\da-f]{8})\b)`;
var SEEN_THROUGH = new RegExp(String.raw`(?:^|[;\s])(?:background(?:-color)?|--[a-z-]+-bg)${CLEAR$1}`, "i");
var PANE_SEEN_THROUGH = new RegExp(String.raw`(?:^|[;\s])--(?:tile|tile-on|tile-frameless|section|section-hero|chip)-bg${CLEAR$1}`, "i");
var TILE = /::part\([^)]*(?<![\w-])tile(?![\w-])/i;
var COLOURED = /(?:^|[;\s])(?:background(?:-color|-image)?|color)\s*:/i;
var read$2 = /* @__PURE__ */ new WeakMap();
function onPanes(css) {
	const known = read$2.get(css);
	if (known) return known;
	const rules = [...css.text.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]*)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
		selector,
		body
	}));
	const page = rules.filter(({ selector }) => PAGE$4.test(selector));
	const found = {
		clears: rules.some(({ selector, body }) => PANES.test(selector) && SEEN_THROUGH.test(body)) || page.some(({ body }) => PANE_SEEN_THROUGH.test(body)),
		tiles: rules.some(({ selector, body }) => TILE.test(selector) && COLOURED.test(body)),
		onPage: page.flatMap(({ body }) => [...body.matchAll(/(?:^|[;\s])(--[a-z0-9-]+)\s*:/gi)].map(([, name]) => name))
	};
	read$2.set(css, found);
	return found;
}
// src/theme/theme-assets.ts
var NAMED$3 = /(?:^|[^\w-])(asset:[a-z][a-z0-9-]*)(?![\w\\\-\p{L}\p{M}\p{N}]|\.\w)/gu;
function assetsIn(text) {
	const found = [...text.matchAll(NAMED$3)].map((match) => match[1]);
	if (text.includes("\\")) for (const part of [text, text.replace(/\/\*|\*\//g, " ")]) found.push(...tokenize(part).filter(({ type }) => type === "string" || type === "url").map(({ value }) => value));
	return [...new Set(found.flatMap((value) => assetName(value) ?? []))];
}
var valuesOf$1 = (file) => VALUE_LAYERS.flatMap((layer) => Object.entries(file.values?.[layer] ?? {}));
function themeAssetPlaces(file) {
	const places = /* @__PURE__ */ new Map();
	const at = (name) => places.get(name) ?? places.set(name, {
		values: [],
		css: false
	}).get(name);
	for (const [value, text] of valuesOf$1(file)) for (const name of assetsIn(text)) at(name).values.push(value);
	for (const name of file.css ? assetsIn(file.css.text) : []) at(name).css = true;
	return places;
}
var themeAssets = (file) => [...themeAssetPlaces(file).keys()];
function withoutAssets(file, gone = () => true) {
	const names = (text) => assetsIn(text).some(gone);
	if (!valuesOf$1(file).some(([, text]) => names(text))) return file;
	const { values: before, ...rest } = file;
	const values = {};
	for (const layer of VALUE_LAYERS) {
		const kept = Object.entries(before?.[layer] ?? {}).filter(([, text]) => !names(text));
		if (kept.length > 0) values[layer] = Object.fromEntries(kept);
	}
	return Object.keys(values).length > 0 ? {
		...file,
		values
	} : rest;
}
// src/theme/theme-file.ts
var LIMITS_LOOKS = {
	themes: 50,
	nameLength: 60,
	fileBytes: 65536,
	valuesPerLayer: 600,
	valueLength: 200,
	totalBytes: 1048576
};
var OWN_ID = /^t-[0-9a-z]{16}$/;
var APP_VERSION = /^\d{1,3}\.\d{1,3}\.\d{1,3}$/;
var ID_LENGTH = 16;
var UNPRINTABLE = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g;
var UNPRINTABLE_ONE = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;
function newThemeId() {
	return `t-${[...crypto.getRandomValues(new Uint8Array(ID_LENGTH))].map((byte) => (byte % 36).toString(36)).join("")}`;
}
var isOwnThemeId = (id) => typeof id === "string" && OWN_ID.test(id);
var isRecord$3 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var own = (record, key) => Object.hasOwn(record, key) ? record[key] : void 0;
function text(value, limit) {
	if (typeof value !== "string") return null;
	return value.replace(UNPRINTABLE, "").replace(/\s+/g, " ").trim().slice(0, limit);
}
var KNOWN$1 = /* @__PURE__ */ new Set([
	"format",
	"id",
	"name",
	"maker",
	"base",
	"seed",
	"userSeed",
	"knobs",
	"app"
]);
var LATEST_FORMAT = 2;
var VALUE_NAME = /^[a-z][a-z0-9-]{0,63}$/;
var UNSAFE_KEYS = /* @__PURE__ */ new Set(["__proto__"]);
var isThemeValue = (name, value) => VALUE_NAME.test(name) && typeof value === "string" && value.length <= LIMITS_LOOKS.valueLength && !UNPRINTABLE_ONE.test(value);
var isKnob = (name, value) => Object.hasOwn(KNOB_VALUES, name) && KNOB_VALUES[name].includes(value);
function parseValues(raw, dropped) {
	if (raw === void 0) return void 0;
	if (!isRecord$3(raw)) {
		dropped.push("values");
		return;
	}
	const values = {};
	for (const layer of Object.keys(raw)) {
		if (UNSAFE_KEYS.has(layer)) continue;
		const layerRaw = raw[layer];
		if (!VALUE_LAYERS.includes(layer) || !isRecord$3(layerRaw)) {
			dropped.push(`values.${layer}`);
			continue;
		}
		const kept = Object.create(null);
		let count = 0;
		for (const name of Object.keys(layerRaw)) {
			if (UNSAFE_KEYS.has(name)) continue;
			const value = layerRaw[name];
			if (!isThemeValue(name, value) || count >= LIMITS_LOOKS.valuesPerLayer) {
				dropped.push(`values.${layer}.${name}`);
				continue;
			}
			kept[name] = value;
			count += 1;
		}
		if (count > 0) values[layer] = { ...kept };
	}
	return Object.keys(values).length > 0 ? values : void 0;
}
var isCssVersion = (raw) => typeof raw === "number" && Number.isInteger(raw) && raw >= 1 && raw <= 99;
function parseCss(raw, dropped) {
	if (raw === void 0) return void 0;
	if (isRecord$3(raw) && isCssVersion(raw["version"]) && typeof raw["text"] === "string") return {
		version: raw["version"],
		text: raw["text"]
	};
	dropped.push("css");
}
var hasCss = (file) => file.css !== void 0 && file.css.text.trim() !== "";
function fileFormat(file) {
	return file.base === "leeg" || valuesCount(file.values) > 0 || hasCss(file) ? 2 : 1;
}
var GALLERY_CODE_LIMIT = 6e4;
var isNewValue = ([name, value]) => isPickName(name) || name === "font-display" || /\blinear\(/i.test(value);
function minimumApp(file) {
	if (withoutAssets(file) !== file || VALUE_LAYERS.some((layer) => Object.entries(file.values?.[layer] ?? {}).some(isNewValue))) return "1.9.0";
	if (hasCss(file)) return file.css.version > 1 ? "1.9.0" : "1.3.0";
	return fileFormat(file) === 2 ? "1.2.0" : "1.1.0";
}
function written$5(file) {
	const format = fileFormat(file);
	const { css: _css, ...rest } = file;
	const kept = hasCss(file) ? {
		...rest,
		css: file.css
	} : rest;
	if (format === 2) return {
		...kept,
		format
	};
	const { values: _values, ...plain } = kept;
	return {
		...plain,
		format
	};
}
function valuesCount(values) {
	return values === void 0 ? 0 : VALUE_LAYERS.reduce((sum, layer) => sum + Object.keys(values[layer] ?? {}).length, 0);
}
function parseThemeFile(raw) {
	try {
		if (!isRecord$3(raw)) return {
			ok: false,
			reason: "not-a-theme"
		};
		const format = own(raw, "format");
		if (typeof format === "number" && Number.isInteger(format) && format > LATEST_FORMAT) return {
			ok: false,
			reason: "too-new"
		};
		if (format !== 1 && format !== 2) return {
			ok: false,
			reason: "not-a-theme"
		};
		const base = own(raw, "base");
		if (base === void 0) return {
			ok: false,
			reason: "not-a-theme"
		};
		if (!isBase(base) && !(format === 2 && base === "leeg")) return {
			ok: false,
			reason: "too-new"
		};
		if (new TextEncoder().encode(JSON.stringify(raw)).length > LIMITS_LOOKS.fileBytes) return {
			ok: false,
			reason: "too-big"
		};
		const dropped = Object.keys(raw).filter((key) => !KNOWN$1.has(key) && !(format === 2 && (key === "values" || key === "css")));
		const take = (key, value, fallback) => {
			if (value !== null) return value;
			if (own(raw, key) !== void 0) dropped.push(key);
			return fallback;
		};
		const id = take("id", isOwnThemeId(own(raw, "id")) ? own(raw, "id") : null, "") || newThemeId();
		const name = take("name", text(own(raw, "name"), LIMITS_LOOKS.nameLength), "");
		const maker = take("maker", text(own(raw, "maker"), LIMITS_LOOKS.nameLength), "");
		const seedRaw = own(raw, "seed");
		const seed = seedRaw === null ? null : take("seed", typeof seedRaw === "string" && isValidSeed(seedRaw) ? seedRaw.toLowerCase() : null, null);
		const userSeedRaw = own(raw, "userSeed");
		const userSeed = take("userSeed", typeof userSeedRaw === "boolean" ? userSeedRaw : null, true);
		const appRaw = own(raw, "app");
		const app = appRaw === "" ? "" : take("app", typeof appRaw === "string" && APP_VERSION.test(appRaw) ? appRaw : null, "");
		const knobs = {};
		const knobsRaw = own(raw, "knobs");
		if (isRecord$3(knobsRaw)) for (const key of Object.keys(knobsRaw)) if (isKnob(key, knobsRaw[key])) knobs[key] = knobsRaw[key];
		else dropped.push(`knobs.${key}`);
		else if (knobsRaw !== void 0) dropped.push("knobs");
		const values = format === 2 ? parseValues(own(raw, "values"), dropped) : void 0;
		const css = format === 2 ? parseCss(own(raw, "css"), dropped) : void 0;
		const file = {
			format,
			id,
			name,
			maker,
			base,
			seed,
			userSeed,
			knobs,
			app
		};
		if (values !== void 0) file.values = values;
		if (css !== void 0) file.css = css;
		return {
			ok: true,
			file,
			dropped
		};
	} catch {
		return {
			ok: false,
			reason: "not-a-theme"
		};
	}
}
function valueCount(file) {
	return (file.seed === null ? 0 : 1) + Object.keys(file.knobs).length + valuesCount(file.values) + (hasCss(file) ? 1 : 0);
}
// src/theme/picks.ts
var BUNDLED_LETTERS = [
	"sans",
	"system",
	"serif",
	"classic",
	"mono",
	"sleek",
	"legible",
	"rounded",
	"narrow"
];
var NEW_LETTERS = [
	"classic",
	"mono",
	"sleek",
	"legible",
	"rounded",
	"narrow"
];
var ICON_SETS = [
	"phosphor",
	"lucide",
	"tabler"
];
Object.freeze({
	letter: null,
	display: null,
	icons: null,
	tileShape: null,
	iconShape: Object.freeze({
		off: null,
		on: null
	}),
	motion: null,
	living: false,
	iconFiles: Object.freeze({})
});
var oneOf$2 = (texts) => ({
	write: (value) => value,
	read: (text) => texts.find((one) => one === text) ?? null
});
var onOnly = {
	write: () => "on",
	read: (text) => text === "on" ? true : null
};
var WHOLE = /^(?:0|[1-9]\d?|100)$/;
var numbersIn = (texts) => texts.every((text) => WHOLE.test(text)) ? texts.map(Number) : null;
var wholes = (values) => values.map((value) => Math.round(Math.min(100, Math.max(0, value)))).join(" ");
var shapes = (room) => ({
	write: (pick) => "shape" in pick ? pick.shape : [pick.file, ...room && pick.room ? [wholes(pick.room)] : []].join(" "),
	read: (text) => {
		const shape = SHAPE_NAMES.find((name) => name === text);
		if (shape) return { shape };
		const [file, ...rest] = text.split(" ");
		if (assetName(file) === null) return null;
		if (rest.length === 0) return { file };
		const edges = room && rest.length === 4 ? numbersIn(rest) : null;
		if (!edges) return null;
		const [left, top, right, bottom] = edges;
		return left + right < 100 && top + bottom < 100 ? {
			file,
			room: [
				left,
				top,
				right,
				bottom
			]
		} : null;
	}
});
var motions = {
	write: (motion) => typeof motion === "string" ? motion : `spring ${wholes([motion.bounce, motion.damping])}`,
	read: (text) => {
		if (text === "calm" || text === "none") return text;
		const [word, ...rest] = text.split(" ");
		const steps = word === "spring" && rest.length === 2 ? numbersIn(rest) : null;
		return steps && {
			bounce: steps[0],
			damping: steps[1]
		};
	}
};
var iconFiles = {
	write: ({ file, colours }) => colours ? `${file} colours` : file,
	read: (text) => {
		const [file, ...rest] = text.split(" ");
		const colours = rest.length === 1 && rest[0] === "colours";
		return assetName(file) !== null && (colours || rest.length === 0) ? {
			file,
			colours
		} : null;
	}
};
var KEPT$1 = {
	letter: ["pick-letter", oneOf$2(NEW_LETTERS)],
	display: ["pick-display", oneOf$2(BUNDLED_LETTERS)],
	icons: ["pick-icons", oneOf$2(ICON_SETS)],
	tileShape: ["pick-tile-shape", shapes(true)],
	iconOff: ["pick-icon-off", shapes(false)],
	iconOn: ["pick-icon-on", shapes(false)],
	motion: ["pick-motion", motions],
	living: ["pick-living", onOnly]
};
var ICON_FILE = "icon-file-";
var ICON$1 = /^[a-z0-9_]{1,54}$/;
var PICK_NAME = /^(?:icon-file|pick(?!-(?:row-height|icon-box|badge-fg)$))-./;
var isPickName = (name) => PICK_NAME.test(name);
var tidy = (text) => text.trim().replace(/\s+/g, " ");
function picksOf(file) {
	const both = file.values?.both ?? {};
	const read = ([name, way]) => Object.hasOwn(both, name) ? way.read(tidy(both[name])) : null;
	const own = Object.entries(both).flatMap(([name, text]) => {
		const icon = name.startsWith(ICON_FILE) ? name.slice(10).replace(/-/g, "_") : "";
		const ref = ICON$1.test(icon) ? iconFiles.read(tidy(text)) : null;
		return ref ? [[icon, ref]] : [];
	});
	return {
		letter: read(KEPT$1.letter),
		display: read(KEPT$1.display),
		icons: read(KEPT$1.icons),
		tileShape: read(KEPT$1.tileShape),
		iconShape: {
			off: read(KEPT$1.iconOff),
			on: read(KEPT$1.iconOn)
		},
		motion: read(KEPT$1.motion),
		living: read(KEPT$1.living) ?? false,
		iconFiles: Object.fromEntries(own)
	};
}
// src/theme/styles.ts
var ROLES_KEPT = 36;
var kept = /* @__PURE__ */ new Map();
function keptRoles(key, work) {
	const roles = kept.get(key) ?? Object.freeze(work());
	kept.delete(key);
	kept.set(key, roles);
	if (kept.size > ROLES_KEPT) kept.delete(kept.keys().next().value);
	return roles;
}
var rolesOf = (seed, mode, contrast, scheme = "tonalSpot") => keptRoles(`${seed} ${mode} ${contrast} ${scheme}`, () => colorTokens(seed, mode, contrast, scheme));
var attentionRoles = (seed, mode, contrast) => keptRoles(`${seed} ${mode} ${contrast} attention`, () => warnRoles(seed, mode, contrast));
function dangerRoles(seed, mode, contrast) {
	return Object.fromEntries(Object.entries(rolesOf(seed, mode, contrast)).filter(([name]) => DASHBOARD_ROLES.has(name)));
}
function cssOf({ css }) {
	if (!css) return {};
	const { clears, tiles, onPage } = onPanes(css);
	return {
		...clears ? { clearsPanes: true } : {},
		...tiles ? { coloursTiles: true } : {},
		...onPage.length > 0 ? { saidOnPage: onPage } : {}
	};
}
function styleOf(file) {
	const picks = picksOf(file);
	const chosen = {
		picks,
		ownLetterInCss: lettersInCss(file).length > 0,
		...cssOf(file),
		...file.values === void 0 ? {} : { values: file.values }
	};
	if (file.base === "leeg") return {
		base: "leeg",
		knobs: { ...RUSTIG_KNOBS },
		scheme: SCHEMES.normal,
		contrast: CONTRASTS.normal,
		system: {
			...LEEG_SYSTEM,
			...pickSystem(picks)
		},
		components: { ...LEEG_COMPONENTS },
		...chosen
	};
	const knobs = {
		...RUSTIG_KNOBS,
		...BASE_KNOBS[file.base],
		...file.knobs
	};
	return {
		base: file.base,
		knobs,
		scheme: SCHEMES[knobs.strength],
		contrast: CONTRASTS[knobs.contrast],
		system: {
			...knobSystem(knobs),
			...pickSystem(picks)
		},
		components: {
			...BASE_COMPONENTS[file.base],
			...knobComponents(knobs)
		},
		...chosen
	};
}
var ON_TILE_COLOURS = [
	"photo-control-ground",
	"photo-control-fill",
	"photo-stale-part"
];
var sameAsAlways = (names) => Object.fromEntries(names.map((name) => [name, rustigExpressive.components[name]]));
var overPhotos = /* @__PURE__ */ new WeakMap();
function overPhoto(style) {
	const more = OVER_PHOTO[style.base];
	if (!more || style.knobs.surfaces !== "see-through" || style.clearsPanes) return style;
	const known = overPhotos.get(style);
	if (known) return known;
	const over = {
		...style,
		components: {
			...style.components,
			...more,
			...style.contrast > 0 ? OVER_PHOTO_CONTRAST[style.base] : {},
			...style.coloursTiles ? sameAsAlways(ON_TILE_COLOURS) : {}
		}
	};
	overPhotos.set(style, over);
	overPhotos.set(over, over);
	return over;
}
var DEEPER = .85;
function clearing(seed, clear, mode) {
	const lightness = mode === "light" && isNearAmber(seed) ? DEEPER : 1;
	return (own, beside) => faded(mixOklab(own, beside, Math.min(1, clear)), clear - 1, lightness);
}
var paler = (clear) => clear <= 1 ? clear / 3 : 1 - (2 - clear) * 2 / 3;
var ON_GROUNDS = [
	"--c-primary-container",
	"--c-secondary-container",
	"--c-tertiary-container"
];
var SURFACES = COLOR_ROLES.filter((role) => role.startsWith("surface")).map((role) => `--c-${role}`);
var seedShares = ({ seed }) => (typeof seed === "string" ? [[seed, 1]] : seed ?? []).filter(([colour, share]) => isValidSeed(colour) && share > 0);
var liveLayer = (values = {}) => Object.fromEntries(Object.entries(values).flatMap(([name, value]) => {
	const checked = checkLiveValue(name, value);
	return checked === null ? [] : [[`--${name}`, checked]];
}));
var withDashes = (values) => Object.fromEntries(Object.entries(values).map(([name, value]) => [`--${name}`, value]));
var stills = /* @__PURE__ */ new WeakMap();
function stillOf(style, mode, density) {
	const known = stills.get(style) ?? /* @__PURE__ */ new Map();
	stills.set(style, known);
	const key = `${mode} ${density}`;
	const before = known.get(key);
	if (before) return before;
	const own = ownLayers(style.values, mode);
	const still = {
		own,
		tokens: Object.freeze({
			...SHAPE_TOKENS,
			...withDashes({
				...rustigExpressive.system,
				...style.system
			}),
			...own.system,
			...withDashes(rustigExpressive.density[density]),
			...own.density,
			...withDashes({
				...rustigExpressive.components,
				...style.components
			})
		})
	};
	known.set(key, still);
	return still;
}
function computeLook(style, settings, systemPrefersDark, live = {}) {
	const seed = isValidSeed(settings.seed) ? settings.seed : rustigExpressive.color.defaultSeed;
	const mode = resolveMode(settings.mode, systemPrefersDark);
	const { own, tokens: still } = stillOf(style, mode, settings.density);
	const seeds = seedShares(live);
	const parts = (fixed, of) => [[fixed, 1 - seeds.reduce((sum, [, share]) => sum + share, 0)], ...seeds.map(([colour, share]) => [of(colour), share])];
	const accent = style.base === "leeg" ? leegColours(mode, chosenAccent(seed)) : null;
	const clear = Math.min(2, Math.max(0, live.clear ?? 0));
	const ground = (colour) => clearing(colour, clear, mode)(leegContainer(mode, colour), leegContainer(mode, besideRed(colour)));
	const leeg = accent && seeds.length > 0 ? leegColours(mode, blend(parts(accent.roles["--c-primary"], (colour) => mixOklab(colour, asStrong(colour, mode), Math.min(1, clear)))), clear > 0 ? blend(parts(accent.roles["--c-primary-container"], ground)) : void 0) : accent;
	const colours = (colour) => rolesOf(colour, mode, style.contrast, style.scheme);
	const clearColours = (colour) => {
		const own = colours(colour);
		if (clear === 0) return own;
		const [beside, clearGround] = [colours(besideRed(colour)), clearing(colour, clear, mode)];
		return {
			...own,
			...Object.fromEntries(ON_GROUNDS.map((name) => [name, clearGround(own[name], beside[name])])),
			...Object.fromEntries(SURFACES.map((name) => [name, faded(own[name], paler(clear))]))
		};
	};
	return withOwnLetters(readableBox({
		...leeg ? leeg.roles : seeds.length > 0 ? blendRoles(parts(colours(seed), clearColours)) : colours(seed),
		...own.roles,
		...dangerRoles(seed, mode, style.contrast),
		...attentionRoles(seed, mode, style.contrast),
		...still,
		...leeg?.marks,
		...own.components,
		...liveLayer(live.values)
	}), style.system, style.ownLetterInCss);
}
function blendRoles(parts) {
	return Object.fromEntries(Object.keys(parts[0][0]).map((name) => [name, blend(parts.map(([roles, share]) => [roles[name], share]))]));
}
var PAPER = {
	r: 1,
	g: 1,
	b: 1,
	a: 1
};
var STRIP_TEXT = [
	"#111111",
	"#ffffff",
	"#000000"
];
var REAL_STATES = [["--box-state-fg", "--box-state-bg"], ["--plan-real-fg", "--plan-real-bg"]];
function readableBox(tokens) {
	const better = REAL_STATES.flatMap(([fg, bg]) => {
		const grounds = coloursOf(tokens[bg] ?? "", tokens)?.map((colour) => over(colour, PAPER));
		if (!grounds) return [];
		const worst = (text) => Math.min(...grounds.flatMap((ground) => (coloursOf(text, tokens) ?? [ground]).map((colour) => contrastOf(over(colour, ground), ground))));
		return worst(tokens[fg] ?? "") >= 4.5 ? [] : [[fg, STRIP_TEXT.reduce((a, b) => worst(a) >= 4.5 || worst(a) >= worst(b) ? a : b)]];
	});
	return better.length === 0 ? tokens : {
		...tokens,
		...Object.fromEntries(better)
	};
}
function sectionLook(style, seed, mode) {
	if (style.base === "leeg") {
		const leeg = leegColours(mode, seed);
		return readableBox({
			...leeg.roles,
			...withDashes({
				...rustigExpressive.components,
				...style.components
			}),
			...leeg.marks,
			...ownLayers(style.values, mode).components
		});
	}
	const roles = Object.entries(rolesOf(seed, mode, style.contrast, style.scheme)).filter(([name]) => !DASHBOARD_ROLES.has(name));
	return readableBox({
		...Object.fromEntries(roles),
		...withDashes({
			...rustigExpressive.components,
			...style.components
		}),
		...ownLayers(style.values, mode).components
	});
}
Object.freeze([...[...COLOR_ROLES, ...EXTRA_ROLES].map((role) => `--c-${role}`).filter((name) => !DASHBOARD_ROLES.has(name)), ...Object.keys(rustigExpressive.components).map((name) => `--${name}`)]);
// src/theme/live.ts
var twoDigits = (part) => Math.round(part * 255).toString(16).padStart(2, "0");
var written$4 = ({ r, g, b, a }) => a === 0 ? "transparent" : `#${[
	r,
	g,
	b
].map(twoDigits).join("")}${a === 1 ? "" : twoDigits(a)}`;
function mixSeen(from, to, share) {
	const [a, b] = [from.a * (1 - share), to.a * share];
	if (a + b === 0) return "transparent";
	const solid = mixOklab(written$4({
		...from,
		a: 1
	}), written$4({
		...to,
		a: 1
	}), b / (a + b));
	return a + b > .999 ? solid : `${solid}${twoDigits(a + b)}`;
}
function groundOf(value, tokens) {
	const gradient = /^linear-gradient\((\d+)deg,(.*)\)$/.exec(value.trim());
	const read = ((gradient && listOf$1(gradient[2])) ?? [value.trim()]).map((part) => {
		const [, text, at] = /^(.*?)(?:\s+(\d+)%)?$/.exec(part);
		const colours = coloursOf(text, tokens);
		return {
			text,
			colour: colours?.length === 1 ? colours[0] : null,
			at: at === void 0 ? null : Number(at)
		};
	});
	read[0].at ??= 0;
	read.at(-1).at ??= 100;
	read.forEach((stop, i) => {
		if (stop.at !== null) return;
		const next = read.findIndex((other, n) => n > i && other.at !== null);
		const before = read[i - 1].at;
		stop.at = before + (read[next].at - before) / (next - i + 1);
	});
	return {
		turn: gradient ? Number(gradient[1]) : null,
		stops: read
	};
}
function mixGround(from, to, share, tokens) {
	if (share <= 0 || from === to) return from;
	if (share >= 1) return to;
	const halfway = share < .5 ? from : to;
	const [a, b] = [groundOf(from, tokens), groundOf(to, tokens)];
	const count = Math.max(a.stops.length, b.stops.length);
	if ([a, b].some((ground) => ground.turn !== null && ground.stops.length !== count)) return halfway;
	const between = (x, y) => Math.round(x + (y - x) * share);
	const stops = Array.from({ length: count }, (_, i) => {
		const [x, y] = [a.stops[a.turn === null ? 0 : i], b.stops[b.turn === null ? 0 : i]];
		return {
			colour: x.text === y.text ? x.text : x.colour && y.colour && mixSeen(x.colour, y.colour, share),
			at: between(a.turn === null ? y.at : x.at, b.turn === null ? x.at : y.at)
		};
	});
	if (stops.some(({ colour }) => colour === null)) return halfway;
	const turn = between(a.turn ?? b.turn ?? 0, b.turn ?? a.turn ?? 0);
	return a.turn === null && b.turn === null ? stops[0].colour : `linear-gradient(${turn}deg, ${stops.map(({ colour, at }) => `${colour} ${at}%`).join(", ")})`;
}
function followedIn(live, { values }, mode) {
	const both = Object.entries(live?.both ?? {}).filter(([name]) => !Object.hasOwn(values?.[mode] ?? {}, name));
	return {
		...Object.fromEntries(both),
		...live?.[mode]
	};
}
var sourceKey = ({ source, slot, prop, from, to }) => source === "lamp" ? `lamp ${slot}` : source === "value" ? `value ${slot === void 0 ? "" : `${slot}.`}${prop} ${from} ${to}` : source;
function seedBetween(value, stand) {
	return [[stand.from, 1 - stand.share], [stand.to, stand.share]].filter(([, share]) => share > 0).flatMap(([moment, share]) => {
		const colours = value.colours;
		return Object.hasOwn(colours, moment) ? [[colours[moment], share]] : [];
	});
}
var HUE_STEP = 15;
var LAMP_SATURATION = [
	.45,
	.65,
	.85
];
function lampSeed({ hue, strength }) {
	const reach = LAMP_SATURATION[strength] / 2;
	const channel = (offset) => {
		const k = (offset + hue / 30) % 12;
		return .5 - reach * Math.max(-1, Math.min(k - 3, 9 - k, 1));
	};
	return `#${[
		0,
		8,
		4
	].map((offset) => twoDigits(channel(offset))).join("")}`;
}
function inLampColour(value, lamp, tokens, most = Infinity, turned = 0) {
	const own = Hct.fromInt(argbFromHex(lampSeed(lamp)));
	const [hue, chroma] = [(own.hue + turned + 360) % 360, Math.min(own.chroma, most)];
	const { turn, stops } = groundOf(value, tokens);
	const tinted = stops.map(({ colour }) => {
		if (!colour || colour.a === 0) return colour && "transparent";
		const { tone } = Hct.fromInt(argbFromHex(written$4({
			...colour,
			a: 1
		})));
		return `${hexFromArgb(Hct.from(hue, chroma, tone).toInt()).toLowerCase()}${colour.a === 1 ? "" : twoDigits(colour.a)}`;
	});
	if (tinted.includes(null)) return value;
	return turn === null ? tinted[0] : `linear-gradient(${turn}deg, ${tinted.map((colour, i) => `${colour} ${Math.round(stops[i].at)}%`).join(", ")})`;
}
var GROUNDS = /* @__PURE__ */ new Set([
	"--tile-bg",
	"--section-bg",
	...TILE_GROUNDS
]);
var CALM = 36;
var WELL_CLEAR = 1.2;
var TURN$1 = 3;
var TURNS = Array.from({ length: 20 }, (_, i) => (i + 1) * TURN$1);
var ALARM_HUE = 30;
function lampValue(name, lamp, tokens) {
	const [ground, still] = [`--${name}`, tokens[`--${name}`]];
	if (!GROUNDS.has(ground)) return inLampColour(still, lamp, tokens);
	const [container] = coloursOf("var(--c-primary-container)", tokens) ?? [];
	const most = Math.max(CALM, container ? Hct.fromInt(argbFromHex(written$4({
		...container,
		a: 1
	}))).chroma : 0);
	const tile = ground === "--section-bg" ? "--tile-frameless-bg" : ground;
	const { hue } = Hct.fromInt(argbFromHex(lampSeed(lamp)));
	const way = hue >= ALARM_HUE && hue < 210 ? 1 : -1;
	for (const turn of [
		0,
		...TURNS.map((by) => by * way),
		...TURNS.map((by) => -by * way)
	]) {
		const colour = inLampColour(still, lamp, tokens, most, turn);
		if (clearOfSignals({
			...tokens,
			[ground]: colour
		}, [tile]).every((far) => far >= WELL_CLEAR)) return colour;
	}
	return inLampColour(still, lamp, tokens, most);
}
var SIGNALS = [
	"--tile-alert-bg",
	"--tile-icon-alert-bg",
	"--tile-warn-bg",
	"--tile-icon-warn-bg"
];
var CLEAR_BY = .1;
var TOWARDS = 8;
function lampOnPage(lamp, tokens) {
	const own = tokens["--c-primary"];
	const main = coloursOf(own, tokens)?.[0];
	if (!lamp || !main) return own;
	const plain = written$4({
		...main,
		a: 1
	});
	const asked = inLampColour(plain, lamp, tokens);
	const signals = SIGNALS.flatMap((name) => coloursOf(`var(${name})`, tokens) ?? []);
	return Array.from({ length: TOWARDS }, (_, i) => mixOklab(asked, plain, i / TOWARDS)).find((colour) => signals.every((signal) => distance$1(coloursOf(colour, tokens)[0], signal) >= CLEAR_BY)) ?? own;
}
function lampsOnPage(tokens) {
	const lamps = Array.from({ length: 360 / HUE_STEP }, (_, i) => i * HUE_STEP).flatMap((hue) => [
		0,
		1,
		2
	].map((strength) => ({
		hue,
		strength
	})));
	return [...new Set([null, ...lamps].map((lamp) => lampOnPage(lamp, tokens)))];
}
var HALVINGS = 6;
var CLEAR_HALVINGS = 5;
var BESIDE = [dangerStandsOut, warnStandsOut].map((standsOut) => (tile, tokens) => standsOut({
	...tokens,
	"--tile-bg": tokens[tile]
}));
var ROUNDING = .005;
var TAKEN = /^var\(--([a-z0-9-]+)\)$/;
function fixedSeed({ style, settings, dark }) {
	const seed = isValidSeed(settings.seed) ? settings.seed : rustigExpressive.color.defaultSeed;
	return style.base === "leeg" ? leegColours(resolveMode(settings.mode, dark), chosenAccent(seed)).roles["--c-primary"] : seed;
}
function partOf$1(live, share, fixed) {
	if (share === 1) return live;
	return {
		...live.seed === void 0 ? {} : { seed: seedShares(live).map(([seed, of]) => [seed, of * share]) },
		...live.values === void 0 ? {} : { values: Object.fromEntries(Object.entries(live.values).map(([name, value]) => [name, mixGround(fixed[`--${name}`] ?? value, value, share, fixed)])) }
	};
}
function judgeOf({ style, settings, dark, lamp, reads }, asked = {}) {
	const fixed = computeLook(style, settings, dark);
	const own = Object.keys(ownLayers(style.values, resolveMode(settings.mode, dark)).components);
	const tiles = ["--tile-on-bg", ...lamp ? ["--flow-bg"] : []];
	let clearest = null;
	const could = () => clearest ??= computeLook(style, settings, dark, {
		...asked,
		clear: 2
	});
	const has = lamp === true && seedShares(asked).length > 0;
	const apart = BESIDE.flatMap((standsOut) => tiles.filter((tile) => standsOut(tile, fixed) || has && standsOut(tile, could())).map((tile) => (tokens) => standsOut(tile, tokens)));
	const ownGround = (values, tokens, tile) => [tile.slice(2), TAKEN.exec(tokens[tile])?.[1]].some((name) => name !== void 0 && Object.hasOwn(values, name));
	const ownApart = (values, tokens) => TILE_GROUNDS.every((tile) => !ownGround(values, tokens, tile) || BESIDE.every((standsOut) => standsOut(tile, tokens) || !standsOut(tile, fixed)));
	const least = /* @__PURE__ */ new Map();
	const leastOf = (tile) => {
		if (!least.has(tile)) {
			const looks = [fixed, ...has ? [could()] : []].map((look) => clearOfSignals(look, [tile]));
			least.set(tile, looks[0].map((_, i) => Math.min(1, Math.max(...looks.map((far) => far[i]))) - ROUNDING));
		}
		return least.get(tile);
	};
	const clearOf = (live, values, tokens) => {
		const all = seedShares(live).length > 0;
		const living = ["--tile-bg", ...TILE_GROUNDS.filter((tile) => all || tiles.includes(tile) || ownGround(values, tokens, tile))];
		return clearOfSignals(tokens, living).every((far, i) => far >= leastOf(living[i >> 1])[i % 2]);
	};
	const places = /* @__PURE__ */ new Map();
	const placesOf = ({ values = {} }) => {
		const names = Object.keys(values).map((name) => `--${name}`);
		const key = names.join(" ");
		const known = places.get(key);
		if (known) return known;
		const pairs = pairsFor(fixed, [...own, ...names]);
		const found = {
			pairs,
			before: new Map(legibility(fixed, pairs).map(({ id, ratio }) => [id, ratio]))
		};
		places.set(key, found);
		return found;
	};
	return {
		fixed,
		good(tokens, live, { values = {} } = live) {
			const { pairs, before } = placesOf(live);
			return legibility(tokens, pairs).every(({ id, ratio, ok }) => ok || ratio >= before.get(id)) && dangerStandsOut(tokens) && warnStandsOut(tokens) && apart.every((still) => still(tokens)) && ownApart(values, tokens) && clearOf(live, values, tokens) && reads?.(tokens) !== false;
		}
	};
}
function liveStep(input, begun) {
	const rest = begun?.rest ?? workOf(input);
	if (begun) begun.rest = rest;
	for (;;) {
		const { done, value } = rest.next();
		if (done) return value;
		if (begun?.enough()) return void 0;
	}
}
function* closest(least, most, halvings, enough) {
	let found = null;
	for (let [no, yes, left] = [
		least,
		most,
		halvings
	]; left > 0; left -= 1) {
		yield;
		const middle = (no + yes) / 2;
		const step = enough(middle);
		if (step) [found, yes] = [step, middle];
		else no = middle;
	}
	return found;
}
function* workOf(input) {
	const { style, settings, dark, live } = input;
	const { fixed, good } = judgeOf(input, live);
	let pulled = -1;
	const at = (part) => {
		pulled += 1;
		const tokens = computeLook(style, settings, dark, part);
		if (!good(tokens, live, part)) return null;
		const seeds = seedShares(part);
		return {
			tokens,
			seed: blend([[fixedSeed(input), 1 - seeds.reduce((sum, [, of]) => sum + of, 0)], ...seeds]),
			live: part,
			pulled
		};
	};
	const whole = at(live);
	if (whole) return whole;
	const { values, ...colour } = live;
	let base = null;
	if (seedShares(live).length > 0) {
		if (values) {
			yield;
			base = at(colour);
		}
		for (let clear = 1; !base && clear <= 2; clear += 1) {
			yield;
			const step = at({
				...colour,
				clear
			});
			if (step) base = (yield* closest(clear - 1, clear, CLEAR_HALVINGS, (middle) => at({
				...colour,
				clear: middle
			}))) ?? step;
		}
	}
	const followed = base?.live ?? {};
	if (base) {
		if (!values) return {
			...base,
			pulled
		};
		if (base.live.clear) {
			yield;
			const step = at({
				...followed,
				values
			});
			if (step) return step;
		}
	}
	const shown = (yield* closest(1, 0, HALVINGS, (away) => at(base ? {
		...followed,
		...partOf$1({ values }, away, fixed)
	} : partOf$1(live, away, fixed)))) ?? base;
	return shown && {
		...shown,
		pulled
	};
}
// src/theme/photo-light.ts
var [LONG, SHORT, POINTS, BYTES$1] = [
	24,
	16,
	4,
	6
];
var [FINER, FINE] = [2, 2];
Math.ceil((3 + LONG * SHORT * (BYTES$1 + FINER ** 2 * FINE)) / 3) * 4;
var numberOf$4 = (name) => Number(rustigExpressive.components[name]);
var [MARGIN, CARD_MARGIN] = [numberOf$4("photo-veil-margin"), numberOf$4("photo-card-margin")];
var STRONGEST$1 = numberOf$4("photo-veil-max");
var PAGE$3 = "--page-bg";
var TEXT_GROUND = "--photo-text-bg";
var bringsGrounds = (tokens) => (tokens["--photo-text-bg"] ?? "transparent") !== "transparent";
var BLACK$2 = {
	r: 0,
	g: 0,
	b: 0,
	a: 1
};
var WHITE$1 = {
	r: 1,
	g: 1,
	b: 1,
	a: 1
};
var NOTHING$1 = {
	...BLACK$2,
	a: 0
};
var [RED, GREEN, BLUE] = [
	"r",
	"g",
	"b"
].map((channel) => Float64Array.from({ length: 256 }, (_, value) => luminance({
	...BLACK$2,
	[channel]: value / 255
})));
RED.map((red, value) => red + GREEN[value] + BLUE[value]);
function each({ cols, cells }, [left, top, right, bottom], seen) {
	for (let row = top; row < bottom; row += 1) for (let at = (row * cols + left) * BYTES$1; at < (row * cols + right) * BYTES$1; at += 3) seen(cells[at], cells[at + 1], cells[at + 2]);
}
function coloursIn$2(map, part) {
	const found = /* @__PURE__ */ new Map();
	each(map, part, (r, g, b) => {
		found.set(r * 65536 + g * 256 + b, {
			r: r / 255,
			g: g / 255,
			b: b / 255,
			a: 1
		});
	});
	return [...found.values()];
}
var greyOf = (value) => ({
	r: value / 255,
	g: value / 255,
	b: value / 255,
	a: 1
});
function greysOf(finest) {
	const found = /* @__PURE__ */ new Set();
	for (let at = 0; at < finest.length; at += FINE) if (finest[at] >= finest[at + 1]) found.add(finest[at]).add(finest[at + 1]);
	return [...found].map(greyOf);
}
var allOf = (map, tokens) => map.finest && bringsGrounds(tokens) ? greysOf(map.finest) : coloursIn$2(map, [
	0,
	0,
	map.cols,
	map.rows
]);
function outermost(colours, lightest) {
	const sign = lightest ? 1 : -1;
	const size = ({ r, g, b }) => sign * (r + g + b);
	const out = [];
	for (const own of [...colours].sort((a, b) => size(b) - size(a))) if (!out.some(({ r, g, b }) => sign * (r - own.r) >= 0 && sign * (g - own.g) >= 0 && sign * (b - own.b) >= 0)) out.push(own);
	return out;
}
var veilOf = (tokens, over) => groundsOf(tokens, over === PAGE$3 ? [PAGE$3] : [over, PAGE$3], NOTHING$1);
var veiled = (photo, veil, percent) => over({
	...veil,
	a: veil.a * (percent / 100)
}, photo);
var bare$2 = (veil) => over(veil, WHITE$1);
function readersOf(tokens, pairs, over$1) {
	const veils = veilOf(tokens, over$1);
	if (!veils?.length) return null;
	const readers = /* @__PURE__ */ new Map();
	for (const { fg, stack, min, current } of pairs) {
		if (!stack.includes(over$1)) continue;
		const own = current === void 0 ? null : coloursOf(tokens[current] ?? "", tokens)?.[0] ?? null;
		const texts = coloursOf(tokens[fg] ?? "", tokens, own);
		if (!texts) return null;
		let layers = [[]];
		for (const name of stack.slice(0, stack.indexOf(over$1)).reverse()) {
			const colours = coloursOf(tokens[name] ?? "", tokens, own);
			if (!colours) return null;
			layers = layers.flatMap((below) => colours.map((colour) => [...below, colour]));
		}
		for (const text of texts) for (const between of layers) for (const veil of veils) {
			const ground = between.reduce((below, layer) => over(layer, below), bare$2(veil));
			const key = [
				text,
				veil,
				...between
			].map(({ r, g, b, a }) => `${r} ${g} ${b} ${a}`).join();
			readers.set(key, {
				text,
				between,
				veil,
				lighter: luminance(over(text, ground)) > luminance(ground),
				min: Math.max(min, readers.get(key)?.min ?? 0)
			});
		}
	}
	return [...readers.values()];
}
var onPhoto = ({ between }) => between.every(({ a }) => a < 1);
function standsOut({ text, between, veil, lighter }, photo, percent) {
	const ground = between.reduce((below, layer) => over(layer, below), veiled(photo, veil, percent));
	const [letter, beneath] = [luminance(over(text, ground)) + .05, luminance(ground) + .05];
	return lighter ? letter / beneath : beneath / letter;
}
var ON_FINEST = 3;
function coloursBehind(photo) {
	const [light, dark] = [outermost(photo, true), outermost(photo, false)];
	return ({ text, lighter }) => text.a < 1 ? photo : lighter ? light : dark;
}
function lowestFrom(from, valueAt) {
	if (valueAt(from) <= valueAt(from + 1)) return from;
	let [low, high] = [from + 1, 100];
	while (low < high) {
		const middle = Math.floor((low + high) / 2);
		if (valueAt(middle) <= valueAt(middle + 1)) high = middle;
		else low = middle + 1;
	}
	return low;
}
function weakestVeil(map, tokens, pairs, over) {
	const readers = readersOf(tokens, pairs, over);
	if (!readers?.length) return null;
	const seen = [{
		behind: coloursBehind(allOf(map, tokens)),
		most: Infinity
	}];
	if (map.finest && !bringsGrounds(tokens)) seen.push({
		behind: coloursBehind(greysOf(map.finest)),
		most: ON_FINEST
	});
	let least = 0;
	for (const reader of readers) {
		if (standsOut(reader, bare$2(reader.veil), 0) < reader.min) return null;
		if (!onPhoto(reader)) continue;
		for (const { behind, most } of seen) {
			const min = Math.min(reader.min, most);
			for (const colour of behind(reader)) {
				let percent = reader.lighter ? least : lowestFrom(least, (at) => standsOut(reader, colour, at));
				if (standsOut(reader, colour, percent) >= min) continue;
				while (percent <= STRONGEST$1 && standsOut(reader, colour, percent) < min) percent += 1;
				if (percent > STRONGEST$1) return null;
				least = percent;
			}
		}
	}
	return least;
}
var above = (least, margin) => Math.min(STRONGEST$1, (least ?? STRONGEST$1) + margin);
var shownVeil = (chosen, least) => chosen ?? above(least, MARGIN);
function veiledGrounds(map, tokens, over, veil, most = Infinity) {
	const photo = allOf(map, tokens);
	const all = [...new Map((veilOf(tokens, over) ?? []).flatMap((own) => photo.map((colour) => veiled(colour, own, veil))).map((ground) => [Object.values(ground).join(), ground])).values()];
	if (all.length <= most) return all;
	const sorted = all.sort((a, b) => luminance(b) - luminance(a));
	const lightest = Math.floor(most / 2);
	return [...sorted.slice(0, lightest), ...sorted.slice(sorted.length - (most - lightest))];
}
// src/theme/photo-pairs.ts
var [PAGE$2, SECTION, LIT] = [
	"--page-bg",
	"--section-bg",
	"--tile-on-bg"
];
var LAYER = {
	page: PAGE$2,
	section: SECTION,
	card: SECTION,
	"card-lit": LIT
};
var layerOf = (under) => LAYER[under];
var onSection = TEXT_PAIRS.filter(({ stack }) => stack.includes(SECTION));
var FRAMELESS = {
	"--tile-bg": "--tile-frameless-bg",
	"--tile-icon-bg": "--tile-frameless-inner-bg"
};
var frameless = (pair) => ({
	...pair,
	id: `${pair.id}-frameless`,
	stack: pair.stack.filter((name) => name !== SECTION).map((name) => FRAMELESS[name] ?? name)
});
var ON = {
	page: [
		...TEXT_PAIRS.filter(({ stack }) => stack.at(-1) === PAGE$2),
		{
			id: "quiet",
			fg: "--c-on-surface-variant",
			stack: [PAGE$2],
			min: 4.5
		},
		{
			id: "rail-open",
			fg: "--rail-item-active-fg",
			stack: [PAGE$2],
			min: 4.5
		},
		{
			id: "section-menu",
			fg: "--section-menu-trigger-fg",
			stack: [PAGE$2],
			min: 3
		},
		...onSection.map(frameless)
	],
	section: onSection,
	card: [{
		id: "card",
		fg: "--section-fg",
		stack: [SECTION, PAGE$2],
		min: 4.5
	}, {
		id: "card-facts",
		fg: "--c-on-surface-variant",
		stack: [SECTION, PAGE$2],
		min: 4.5
	}],
	"card-lit": [{
		id: "card-lit",
		fg: "--tile-on-fg",
		stack: [LIT, PAGE$2],
		min: 4.5
	}]
};
var STRAIGHT = {
	page: /* @__PURE__ */ new Set([
		"page",
		"header",
		"rail",
		"rail-active",
		"quiet",
		"rail-open",
		"section-menu",
		"section-frameless",
		"section-count-frameless"
	]),
	section: /* @__PURE__ */ new Set(["section", "section-count"])
};
var MARKS$1 = [
	"--slider-fill",
	"--slider-off-fill",
	"--chart-line",
	"--chart-line-2",
	"--chart-line-3",
	"--chart-line-4",
	"--tank-fill",
	"--tile-badge-fg",
	"--widget-gauge-fill",
	"--widget-weather-icon",
	"--widget-energy-icon",
	"--widget-energy-sun",
	"--widget-energy-use",
	"--widget-energy-device-bar"
];
var ON_PANES = [
	...[
		"--tile-fg",
		"--tile-state-fg",
		"--list-hint-fg"
	].map((fg) => ({
		id: `cell ${fg}`,
		fg,
		stack: [
			"--tile-cell-bg",
			"--tile-bg",
			SECTION,
			PAGE$2
		],
		min: 4.5
	})),
	...["--tile-fg", "--tile-state-fg"].map((fg) => ({
		id: `fresh ${fg}`,
		fg,
		stack: [
			"--list-fresh-row-bg",
			"--tile-bg",
			SECTION,
			PAGE$2
		],
		min: 4.5
	})),
	{
		id: "held",
		fg: "--tile-fg",
		stack: [
			"--photo-control-fill",
			"--tile-bg",
			"--tile-bg",
			SECTION,
			PAGE$2
		],
		current: "--tile-fg",
		min: 4.5
	},
	{
		id: "held-on",
		fg: "--tile-on-fg",
		stack: [
			"--photo-control-fill",
			"--tile-on-bg",
			"--tile-on-bg",
			SECTION,
			PAGE$2
		],
		current: "--tile-on-fg",
		min: 4.5
	},
	{
		id: "list-clear",
		fg: "--list-clear-fg",
		stack: [
			"--tile-bg",
			SECTION,
			PAGE$2
		],
		min: 4.5
	},
	{
		id: "chart-times",
		fg: "--chart-label-fg",
		stack: [
			"--tile-bg",
			SECTION,
			PAGE$2
		],
		current: "--tile-fg",
		min: 4.5
	},
	...MARKS$1.map((fg) => ({
		id: `mark ${fg}`,
		fg,
		stack: [
			"--tile-bg",
			SECTION,
			PAGE$2
		],
		min: 3
	}))
];
var ON_HERO = [{
	id: "hero-times",
	fg: "--chart-label-fg",
	stack: ["--section-hero-bg", PAGE$2],
	current: "--section-hero-fg",
	min: 4.5
}, {
	id: "hero-chart-2",
	fg: "--hero-chart-line-2",
	stack: ["--section-hero-bg", PAGE$2],
	min: 3
}];
var MORE = {
	page: [...ON_PANES.map(frameless), ...ON_HERO],
	section: ON_PANES
};
var GROUNDED = Object.fromEntries(Object.keys(ON).map((under) => {
	const straight = STRAIGHT[under];
	const beneath = under === "section" ? 2 : 1;
	return [under, [...ON[under].map((pair) => straight?.has(pair.id) ? {
		...pair,
		stack: [
			...pair.stack.slice(0, -beneath),
			TEXT_GROUND,
			...pair.stack.slice(-beneath)
		]
	} : pair), ...MORE[under] ?? []]];
}));
function pairsOn(under, tokens) {
	const pairs = (bringsGrounds(tokens) ? GROUNDED : ON)[under];
	const reads = new Set(legibility(tokens, pairs).filter(({ ok }) => ok).map(({ id }) => id));
	return pairs.filter(({ id }) => reads.has(id));
}
// src/theme/page-photo.ts
var PAGE$1 = "--page-bg";
var STRONGEST = shownVeil(void 0, null);
var STEP = 4;
var mapOf = (colours) => ({
	cols: colours.length,
	rows: 1,
	cells: Uint8Array.from(colours.flatMap((hex) => {
		const own = [
			1,
			3,
			5
		].map((at) => parseInt(hex.slice(at, at + 2), 16));
		return [...own, ...own];
	}))
});
function veilsOf(tokens, map) {
	const chosen = /^(\d+(?:\.\d+)?)%$/.exec(tokens["--page-veil"] ?? "");
	if (chosen) return [Number(chosen[1])];
	const least = shownVeil(void 0, weakestVeil(map, tokens, pairsOn("page", tokens), PAGE$1));
	return [...Array.from({ length: Math.ceil((STRONGEST - least) / STEP) }, (_, at) => least + at * STEP), STRONGEST];
}
function looksOnPage(style, mode) {
	const over = overPhoto(style);
	return assetName(ownLayers(style.values, mode).components["--page-photo"] ?? "") === null || over === style ? [style] : [style, over];
}
function photoGrounds(tokens, pictures) {
	const name = assetName(tokens["--page-photo"] ?? "");
	const colours = name === null ? [] : pictures(name);
	if (colours.length === 0) return [];
	const map = mapOf(colours);
	return veilsOf(tokens, map).flatMap((veil) => veiledGrounds(map, tokens, PAGE$1, veil));
}
// src/theme/css/allowed.ts
var COLOUR = { pieces: ["colour"] };
var STYLE_WORDS = [
	"none",
	"solid",
	"dashed",
	"dotted",
	"double",
	"groove",
	"ridge",
	"inset",
	"outset"
];
var BORDER_WIDTH = [0, 16];
var BORDER = {
	pieces: [
		"colour",
		"length",
		"keyword"
	],
	keywords: [
		...STYLE_WORDS,
		"thin",
		"medium",
		"thick"
	],
	length: BORDER_WIDTH
};
var RADIUS = {
	pieces: ["length", "percentage"],
	length: [0, 999],
	percentage: [0, 50]
};
var SPACE$3 = {
	pieces: ["length"],
	length: [0, 64]
};
var BACKGROUND = {
	pieces: [
		"colour",
		"gradient",
		"picture",
		"keyword",
		"length",
		"percentage"
	],
	keywords: [
		"none",
		"no-repeat",
		"repeat",
		"repeat-x",
		"repeat-y",
		"round",
		"space",
		"cover",
		"contain",
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"auto",
		"fixed",
		"scroll",
		"local"
	],
	length: [-2e3, 2e3],
	percentage: [-100, 200],
	slash: true
};
var TIMING = [
	"linear",
	"ease",
	"ease-in",
	"ease-out",
	"ease-in-out",
	"step-start",
	"step-end"
];
var SHADOW_BOX = {
	pieces: [
		"colour",
		"length",
		"keyword"
	],
	keywords: ["none", "inset"],
	list: true,
	shadow: "box"
};
var SHADOW_TEXT = {
	pieces: [
		"colour",
		"length",
		"keyword"
	],
	keywords: ["none"],
	list: true,
	shadow: "text"
};
var MOVING = Object.freeze([
	"color",
	"background",
	"background-color",
	"background-image",
	"background-position",
	"box-shadow",
	"text-shadow",
	"border-color",
	"outline-color",
	"border-top-color",
	"border-right-color",
	"border-bottom-color",
	"border-left-color",
	"text-decoration-color"
]);
var TRANSITION_MS = 2e3;
var WIDE = Object.freeze({
	"color": COLOUR,
	"background-color": COLOUR,
	"caret-color": COLOUR,
	"accent-color": COLOUR,
	"text-decoration-color": COLOUR,
	"outline-color": COLOUR,
	"background": BACKGROUND,
	"background-image": BACKGROUND,
	"background-size": BACKGROUND,
	"background-position": BACKGROUND,
	"background-repeat": BACKGROUND,
	"border": BORDER,
	"border-top": BORDER,
	"border-right": BORDER,
	"border-bottom": BORDER,
	"border-left": BORDER,
	"border-color": COLOUR,
	"border-top-color": COLOUR,
	"border-right-color": COLOUR,
	"border-bottom-color": COLOUR,
	"border-left-color": COLOUR,
	"border-style": {
		pieces: ["keyword"],
		keywords: STYLE_WORDS
	},
	"border-width": {
		pieces: ["length"],
		length: BORDER_WIDTH
	},
	"border-radius": RADIUS,
	"border-top-left-radius": RADIUS,
	"border-top-right-radius": RADIUS,
	"border-bottom-left-radius": RADIUS,
	"border-bottom-right-radius": RADIUS,
	"outline": {
		...BORDER,
		length: [0, 8]
	},
	"outline-style": {
		pieces: ["keyword"],
		keywords: STYLE_WORDS
	},
	"outline-width": {
		pieces: ["length"],
		length: [0, 8]
	},
	"box-shadow": SHADOW_BOX,
	"text-shadow": SHADOW_TEXT,
	"font-family": {
		pieces: ["family"],
		list: true
	},
	"font-weight": {
		pieces: ["number", "keyword"],
		keywords: [
			"normal",
			"bold",
			"lighter",
			"bolder"
		],
		number: [100, 900]
	},
	"font-style": {
		pieces: ["keyword"],
		keywords: [
			"normal",
			"italic",
			"oblique"
		]
	},
	"font-variant": {
		pieces: ["keyword"],
		keywords: [
			"normal",
			"small-caps",
			"all-small-caps",
			"tabular-nums",
			"proportional-nums",
			"oldstyle-nums",
			"lining-nums"
		]
	},
	"font-variant-numeric": {
		pieces: ["keyword"],
		keywords: [
			"normal",
			"tabular-nums",
			"proportional-nums",
			"oldstyle-nums",
			"lining-nums",
			"slashed-zero"
		]
	},
	"font-size": {
		pieces: ["length", "percentage"],
		em: [.75, 2],
		percentage: [75, 200]
	},
	"letter-spacing": {
		pieces: ["length", "keyword"],
		keywords: ["normal"],
		length: [-4, 16]
	},
	"word-spacing": {
		pieces: ["length", "keyword"],
		keywords: ["normal"],
		length: [-4, 32]
	},
	"line-height": {
		pieces: ["number", "keyword"],
		keywords: ["normal"],
		number: [.8, 3]
	},
	"text-transform": {
		pieces: ["keyword"],
		keywords: [
			"none",
			"uppercase",
			"lowercase",
			"capitalize"
		]
	},
	"text-decoration": {
		pieces: [
			"keyword",
			"colour",
			"length"
		],
		keywords: [
			"none",
			"underline",
			"overline",
			"line-through",
			...STYLE_WORDS,
			"wavy"
		],
		length: [0, 8]
	},
	"text-decoration-line": {
		pieces: ["keyword"],
		keywords: [
			"none",
			"underline",
			"overline",
			"line-through"
		]
	},
	"text-decoration-style": {
		pieces: ["keyword"],
		keywords: [...STYLE_WORDS, "wavy"]
	},
	"text-align": {
		pieces: ["keyword"],
		keywords: [
			"left",
			"right",
			"center",
			"start",
			"end",
			"justify"
		]
	},
	"padding": SPACE$3,
	"padding-top": SPACE$3,
	"padding-right": SPACE$3,
	"padding-bottom": SPACE$3,
	"padding-left": SPACE$3,
	"padding-inline": SPACE$3,
	"padding-block": SPACE$3,
	"gap": SPACE$3,
	"row-gap": SPACE$3,
	"column-gap": SPACE$3,
	"content": { pieces: ["empty-string"] },
	"animation": {
		pieces: [
			"time",
			"number",
			"keyword"
		],
		keywords: [
			...TIMING,
			"infinite",
			"normal",
			"reverse",
			"alternate",
			"alternate-reverse",
			"none",
			"forwards",
			"backwards",
			"both",
			"running",
			"paused"
		],
		number: [0, 1e3],
		animation: true,
		list: true
	},
	"animation-name": {
		pieces: ["keyword"],
		keywords: ["none"],
		animation: true,
		list: true
	},
	"animation-duration": {
		pieces: ["time"],
		list: true
	},
	"animation-delay": {
		pieces: ["time"],
		list: true
	},
	"animation-timing-function": {
		pieces: ["keyword"],
		keywords: TIMING,
		list: true
	},
	"animation-iteration-count": {
		pieces: ["number", "keyword"],
		keywords: ["infinite"],
		number: [0, 1e3],
		list: true
	},
	"animation-direction": {
		pieces: ["keyword"],
		keywords: [
			"normal",
			"reverse",
			"alternate",
			"alternate-reverse"
		],
		list: true
	},
	"transition": {
		pieces: ["time", "keyword"],
		keywords: [...TIMING],
		transition: true,
		list: true,
		maxTime: TRANSITION_MS,
		oneTime: true
	},
	"transition-property": {
		pieces: ["keyword"],
		keywords: [],
		transition: true,
		list: true
	},
	"transition-duration": {
		pieces: ["time"],
		list: true,
		maxTime: TRANSITION_MS,
		oneTime: true
	},
	"transition-timing-function": {
		pieces: ["keyword"],
		keywords: TIMING,
		list: true
	}
});
var NARROW = Object.freeze(Object.fromEntries([
	"color",
	"background-color",
	"background",
	"background-image",
	"border",
	"border-top",
	"border-right",
	"border-bottom",
	"border-left",
	"border-color",
	"border-style",
	"border-width",
	"border-radius",
	"border-top-left-radius",
	"border-top-right-radius",
	"border-bottom-left-radius",
	"border-bottom-right-radius",
	"font-family",
	"font-weight",
	"letter-spacing",
	"text-transform",
	"padding",
	"padding-top",
	"padding-right",
	"padding-bottom",
	"padding-left",
	"gap"
].map((name) => {
	const spec = WIDE[name];
	return [name, name.startsWith("background") ? {
		...spec,
		pieces: spec.pieces.filter((piece) => piece !== "picture")
	} : spec];
})));
var SHADOW_BOUNDS = {
	offset: 16,
	blur: 64,
	spread: 16
};
var words$1 = (...keywords) => ({
	pieces: ["keyword"],
	keywords
});
var MOST_PX = 2e3;
var SIZE$2 = {
	pieces: [
		"length",
		"percentage",
		"keyword"
	],
	keywords: [
		"auto",
		"min-content",
		"max-content",
		"fit-content"
	],
	length: [0, MOST_PX],
	percentage: [0, 400],
	box: [0, 400]
};
var MOST$8 = {
	...SIZE$2,
	keywords: [...SIZE$2.keywords, "none"]
};
var OFFSET = {
	pieces: [
		"length",
		"percentage",
		"keyword"
	],
	keywords: ["auto"],
	length: [-2e3, MOST_PX],
	percentage: [-200, 200],
	box: [-200, 200]
};
var ALIGN = words$1("auto", "normal", "stretch", "start", "end", "center", "left", "right", "flex-start", "flex-end", "self-start", "self-end", "baseline", "first", "last", "space-between", "space-around", "space-evenly", "safe", "unsafe");
var GROW = {
	pieces: ["number"],
	number: [0, 100]
};
var TRACKS = {
	pieces: [
		"length",
		"percentage",
		"keyword"
	],
	keywords: [
		"auto",
		"min-content",
		"max-content"
	],
	length: [0, MOST_PX],
	percentage: [0, 400],
	box: [0, 400],
	reader: "tracks"
};
var TEMPLATE$1 = {
	...TRACKS,
	keywords: [...TRACKS.keywords, "none"]
};
var lines$1 = (most) => ({
	pieces: [],
	reader: "lines",
	most
});
var LETTER_SIZE = {
	pieces: ["length", "percentage"],
	em: [.5, 6],
	percentage: [50, 600],
	box: [0, 100]
};
var following = (...names) => Object.fromEntries(names.map((name) => [name, {
	...WIDE[name],
	box: [0, 50]
}]));
var FILTER = {
	pieces: [],
	reader: "filter"
};
var TURN_BOUNDS = {
	turn: 360,
	skew: 45,
	scale: 4
};
var FILTER_BOUNDS = {
	blur: [0, 40],
	brightness: [.5, 1.5],
	contrast: [.5, 1.5],
	saturate: [0, 1],
	grayscale: [0, 1],
	shadows: 4
};
var SHAPE_POINTS = [3, 64];
var CONTAINER_ASKS = Object.freeze(["width", "height"]);
var ACROSS_UNITS = Object.freeze(["cqw", "cqi"]);
var BOX_UNITS = Object.freeze([
	...ACROSS_UNITS,
	"cqh",
	"cqb"
]);
var BEHIND = Object.freeze({
	tile: "var(--_bg,var(--tile-bg))",
	section: "var(--section-bg)",
	hero: "var(--section-hero-bg)",
	page: "var(--page-bg)",
	rest: "var(--rest-bg)",
	popup: "var(--c-surface-container-low)"
});
var GLASS = "backdrop-filter";
var GLASS_BEFORE = "-webkit-backdrop-filter";
var across = (list) => Object.freeze(Object.fromEntries(Object.entries(list).map(([name, spec]) => [name, spec.box ? {
	...spec,
	across: true
} : spec])));
var GRID = {
	"grid-template-columns": TEMPLATE$1,
	"grid-template-rows": TEMPLATE$1,
	"grid-template-areas": {
		pieces: [],
		reader: "areas",
		maxLength: 600
	}
};
var OUTER = across(GRID);
var PLACING = {
	"inset": OFFSET,
	"inset-inline": OFFSET,
	"inset-block": OFFSET,
	"top": OFFSET,
	"right": OFFSET,
	"bottom": OFFSET,
	"left": OFFSET,
	"margin": OFFSET,
	"margin-inline": OFFSET,
	"margin-block": OFFSET,
	"margin-top": OFFSET,
	"margin-right": OFFSET,
	"margin-bottom": OFFSET,
	"margin-left": OFFSET,
	"order": {
		pieces: ["number"],
		number: [-10, 10],
		integer: true
	},
	"grid-area": lines$1(4),
	"align-self": ALIGN,
	"justify-self": ALIGN
};
var INSIDE$1 = Object.freeze({
	"display": words$1("block", "inline", "inline-block", "flex", "inline-flex", "grid", "inline-grid", "contents", "none"),
	"flex": {
		...SIZE$2,
		pieces: ["number", ...SIZE$2.pieces],
		keywords: [...SIZE$2.keywords, "none"],
		number: [0, 100]
	},
	"flex-grow": GROW,
	"flex-shrink": GROW,
	"flex-basis": {
		...SIZE$2,
		keywords: [...SIZE$2.keywords, "content"]
	},
	"flex-direction": words$1("row", "row-reverse", "column", "column-reverse"),
	"flex-wrap": words$1("nowrap", "wrap", "wrap-reverse"),
	"flex-flow": words$1("row", "row-reverse", "column", "column-reverse", "nowrap", "wrap", "wrap-reverse"),
	...GRID,
	"grid-auto-columns": TRACKS,
	"grid-auto-rows": TRACKS,
	"grid-auto-flow": words$1("row", "column", "dense"),
	"grid-row": lines$1(2),
	"grid-column": lines$1(2),
	"grid-row-start": lines$1(1),
	"grid-row-end": lines$1(1),
	"grid-column-start": lines$1(1),
	"grid-column-end": lines$1(1),
	"align-items": ALIGN,
	"align-content": ALIGN,
	"justify-items": ALIGN,
	"justify-content": ALIGN,
	"place-items": ALIGN,
	"place-content": ALIGN,
	"place-self": ALIGN,
	...PLACING,
	"position": words$1("static", "relative", "absolute"),
	"z-index": {
		pieces: ["number", "keyword"],
		keywords: ["auto"],
		number: [0, 10],
		integer: true
	},
	"width": SIZE$2,
	"height": SIZE$2,
	"min-width": SIZE$2,
	"min-height": SIZE$2,
	"max-width": MOST$8,
	"max-height": MOST$8,
	"aspect-ratio": {
		pieces: ["number", "keyword"],
		keywords: ["auto"],
		number: [.01, MOST_PX],
		slash: true
	},
	"box-sizing": words$1("border-box", "content-box"),
	"opacity": {
		pieces: ["number", "percentage"],
		number: [0, 1],
		percentage: [0, 100]
	},
	"visibility": words$1("visible", "hidden"),
	"background-image": WIDE["background-image"],
	"font-size": LETTER_SIZE,
	"line-height": {
		pieces: [
			"number",
			"length",
			"percentage",
			"keyword"
		],
		keywords: ["normal"],
		number: [.5, 6],
		length: [1, MOST_PX],
		percentage: [50, 600],
		box: [1, 100]
	},
	"white-space": words$1("normal", "nowrap", "pre", "pre-wrap", "pre-line", "break-spaces"),
	"text-overflow": words$1("clip", "ellipsis"),
	"writing-mode": words$1("horizontal-tb", "vertical-rl", "vertical-lr"),
	"text-orientation": words$1("mixed", "upright", "sideways"),
	"font-variation-settings": {
		pieces: [],
		reader: "axes",
		most: 6
	},
	"font-feature-settings": {
		pieces: [],
		reader: "features",
		most: 8
	},
	...following("padding", "padding-top", "padding-right", "padding-bottom", "padding-left", "padding-inline", "padding-block", "gap", "row-gap", "column-gap", "border-radius", "border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius"),
	"transform": {
		...OFFSET,
		reader: "transform"
	},
	"translate": {
		...OFFSET,
		reader: "translate"
	},
	"rotate": {
		pieces: [],
		reader: "rotate"
	},
	"scale": {
		pieces: [],
		reader: "scale"
	},
	"transform-origin": {
		...OFFSET,
		keywords: [
			"left",
			"right",
			"top",
			"bottom",
			"center"
		]
	},
	"perspective": {
		pieces: ["length", "keyword"],
		keywords: ["none"],
		length: [1, MOST_PX]
	},
	"backface-visibility": words$1("visible", "hidden"),
	"filter": FILTER,
	[GLASS]: FILTER,
	[GLASS_BEFORE]: FILTER,
	"isolation": words$1("auto", "isolate"),
	"mix-blend-mode": words$1("normal"),
	"clip-path": {
		...OFFSET,
		reader: "clip",
		maxLength: 1200
	},
	"mask-image": {
		pieces: [
			"gradient",
			"picture",
			"keyword"
		],
		keywords: ["none"],
		list: true,
		cuts: true,
		maxLength: 1200
	},
	"mask-size": {
		...SIZE$2,
		keywords: [
			"auto",
			"cover",
			"contain"
		],
		list: true
	},
	"mask-position": {
		...OFFSET,
		keywords: [
			"left",
			"right",
			"top",
			"bottom",
			"center"
		],
		list: true
	},
	"mask-repeat": {
		...words$1("no-repeat", "repeat", "repeat-x", "repeat-y", "round", "space"),
		list: true
	},
	...Object.fromEntries(Object.entries(WIDE).filter(([name]) => /^(animation|transition)/.test(name)).map(([name, spec]) => [name, {
		...spec,
		inside: true,
		steps: name === "animation" || name === "animation-timing-function"
	}])),
	"animation-play-state": words$1("paused"),
	"animation-fill-mode": {
		...words$1("none", "forwards", "backwards", "both"),
		list: true
	}
});
var MOVING_INSIDE = Object.freeze([.../* @__PURE__ */ new Set([...MOVING, ...Object.keys(INSIDE$1).filter((name) => !/^(animation|transition)/.test(name) && name !== "-webkit-backdrop-filter")])]);
var INSIDE_NAMED = Object.freeze({
	...INSIDE$1,
	"font-size": {
		...LETTER_SIZE,
		em: [.75, 6],
		percentage: [75, 600],
		floor: true
	}
});
var OUTER_BACKDROP = Object.freeze({
	...OUTER,
	"background-image": INSIDE$1["background-image"]
});
var TOUCH = {
	...SIZE$2,
	length: [48, MOST_PX],
	percentage: [1, 400],
	box: [1, 400]
};
var PLACE = across({
	...PLACING,
	"position": words$1("absolute"),
	"width": TOUCH,
	"height": TOUCH
});
// src/theme/css/pieces.ts
var SAFE_IDENT = /^-?[a-z_][a-z0-9_-]*$/i;
var PICTURE$1 = /^data:image\/(png|jpeg|gif|webp|avif|svg\+xml)(;base64)?,[A-Za-z0-9+/=%._~-]*$/;
var COLOUR_FUNCTIONS = /* @__PURE__ */ new Set([
	"rgb",
	"rgba",
	"hsl",
	"hsla",
	"hwb",
	"lab",
	"lch",
	"oklab",
	"oklch"
]);
var GRADIENTS$1 = /* @__PURE__ */ new Set([
	"linear-gradient",
	"radial-gradient",
	"conic-gradient",
	"repeating-linear-gradient",
	"repeating-radial-gradient",
	"repeating-conic-gradient"
]);
var GRADIENT_WORDS = /* @__PURE__ */ new Set([
	"to",
	"left",
	"right",
	"top",
	"bottom",
	"center",
	"circle",
	"ellipse",
	"at",
	"from",
	"in",
	"closest-side",
	"closest-corner",
	"farthest-side",
	"farthest-corner",
	"srgb",
	"srgb-linear",
	"oklab",
	"oklch",
	"lab",
	"lch",
	"hsl",
	"hwb",
	"display-p3",
	"shorter",
	"longer",
	"increasing",
	"decreasing",
	"hue"
]);
var COLOUR_SPACES = /* @__PURE__ */ new Set([
	"srgb",
	"srgb-linear",
	"oklab",
	"oklch",
	"lab",
	"lch",
	"hsl",
	"hwb",
	"display-p3",
	"xyz",
	"shorter",
	"longer",
	"increasing",
	"decreasing",
	"hue"
]);
var LENGTH_UNITS = {
	px: 1,
	em: 16,
	rem: 16,
	ch: 8,
	ex: 8
};
var unitOf = (table, unit) => unit !== void 0 && Object.hasOwn(table, unit) ? table[unit] : void 0;
var ANGLE_UNITS = {
	deg: 1,
	turn: 360,
	rad: 180 / Math.PI,
	grad: .9
};
var isAngle = (token) => token.type === "dimension" && unitOf(ANGLE_UNITS, token.unit) !== void 0;
var NAMED_COLOURS = /* @__PURE__ */ new Set([
	"transparent",
	"currentcolor",
	"black",
	"white",
	"red",
	"green",
	"blue",
	"yellow",
	"orange",
	"purple",
	"pink",
	"brown",
	"gray",
	"grey",
	"silver",
	"gold",
	"navy",
	"teal",
	"olive",
	"maroon",
	"lime",
	"aqua",
	"cyan",
	"magenta",
	"fuchsia",
	"indigo",
	"violet",
	"coral",
	"salmon",
	"tomato",
	"crimson",
	"khaki",
	"beige",
	"ivory",
	"linen",
	"lavender",
	"plum",
	"orchid",
	"tan",
	"chocolate",
	"sienna",
	"peru",
	"wheat",
	"snow",
	"honeydew",
	"mintcream",
	"azure",
	"aliceblue",
	"ghostwhite",
	"whitesmoke",
	"seashell",
	"oldlace",
	"floralwhite",
	"cornsilk",
	"lemonchiffon",
	"darkgreen",
	"darkblue",
	"darkred",
	"darkgray",
	"darkgrey",
	"lightgray",
	"lightgrey",
	"dimgray",
	"dimgrey",
	"slategray",
	"slategrey",
	"steelblue",
	"skyblue",
	"royalblue",
	"midnightblue",
	"forestgreen",
	"seagreen",
	"limegreen",
	"springgreen",
	"turquoise",
	"firebrick",
	"darkorange",
	"goldenrod",
	"rebeccapurple",
	"hotpink",
	"deeppink"
]);
var trim = (tokens) => {
	let start = 0;
	let end = tokens.length;
	while (start < end && tokens[start].type === "space") start += 1;
	while (end > start && tokens[end - 1].type === "space") end -= 1;
	return tokens.slice(start, end);
};
var ENDS = [
	"number",
	"percentage",
	"dimension",
	"ident",
	"hash",
	"string",
	"url",
	")"
];
var BEGINS = [
	"number",
	"percentage",
	"dimension",
	"ident",
	"hash",
	"string",
	"url",
	"function"
];
var apart$1 = (tokens) => tokens.flatMap((token, at) => at > 0 && ENDS.includes(tokens[at - 1].type) && BEGINS.includes(token.type) ? [{
	type: "space",
	value: " ",
	line: token.line
}, token] : [token]);
function splitCommas(tokens) {
	const out = [[]];
	let depth = 0;
	for (const token of tokens) {
		if (token.type === "(" || token.type === "function" || token.type === "[") depth += 1;
		else if (token.type === ")" || token.type === "]") depth -= 1;
		if (token.type === "comma" && depth === 0) out.push([]);
		else out.at(-1).push(token);
	}
	return out.map(trim);
}
function argsOf(tokens, at) {
	let depth = 1;
	for (let i = at + 1; i < tokens.length; i += 1) {
		const type = tokens[i].type;
		if (type === "function" || type === "(") depth += 1;
		else if (type === ")") {
			depth -= 1;
			if (depth === 0) return {
				args: tokens.slice(at + 1, i),
				end: i
			};
		}
	}
	return null;
}
var FAMILY = /^[A-Za-z0-9 _-]{1,64}$/;
var OF_HOUSE = /^\s*own-/i;
function family({ type, value }, ctx) {
	const file = ctx.files && type === "string" ? assetName(value) : null;
	const name = file === null ? value : ctx.letter?.(file) ?? "";
	if (file === null && ctx.files && OF_HOUSE.test(value)) return null;
	if (type === "string") return FAMILY.test(name) ? `"${name}"` : null;
	return SAFE_IDENT.test(name) ? name : null;
}
function referable(name) {
	const entry = entryOf(name);
	return entry !== void 0 && entry.kind.kind !== "fixed";
}
var join = (pieces) => pieces.join("").replace(/ {2,}/g, " ").replace(/ ?, ?/g, ",").replace(/\( /g, "(").replace(/ \)/g, ")").trim();
function length$1(token, bounds) {
	const factor = unitOf(LENGTH_UNITS, token.unit ?? "");
	if (factor === void 0 || bounds === void 0 || token.number === void 0) return null;
	const px = token.number * factor;
	return px >= bounds[0] && px <= bounds[1] ? token.value.toLowerCase() : null;
}
var MAX_MIX_DEPTH = 3;
function colour$1(tokens, ctx, depth = 0) {
	if (depth > MAX_MIX_DEPTH) return null;
	const parts = trim(tokens);
	if (parts.length === 0) return null;
	const first = parts[0];
	if (parts.length === 1) {
		if (first.type === "hash") return [
			3,
			4,
			6,
			8
		].includes(first.value.length) && /^[0-9a-f]+$/i.test(first.value) ? `#${first.value.toLowerCase()}` : null;
		if (first.type === "ident") {
			const lower = first.value.toLowerCase();
			return NAMED_COLOURS.has(lower) ? lower === "currentcolor" ? "currentColor" : lower : null;
		}
	}
	if (first.type !== "function") return null;
	const found = argsOf(parts, 0);
	if (!found || found.end !== parts.length - 1) return null;
	const name = first.value.toLowerCase();
	if (name === "var") return variable(found.args) ?? (ctx.files ? ofLamp(found.args) : null);
	if (COLOUR_FUNCTIONS.has(name)) {
		const out = [];
		for (const token of found.args) if (token.type === "space") out.push(" ");
		else if (token.type === "comma") out.push(",");
		else if (token.type === "delim" && token.value === "/") out.push("/");
		else if (token.type === "number" || token.type === "percentage") out.push(token.value);
		else if (isAngle(token)) out.push(token.value.toLowerCase());
		else if (token.type === "ident" && token.value.toLowerCase() === "none") out.push("none");
		else return null;
		return `${name}(${join(out)})`;
	}
	if (name === "color-mix") {
		const groups = splitCommas(found.args);
		if (groups.length !== 3) return null;
		const space = groups[0].filter((token) => token.type !== "space");
		if (space[0]?.type !== "ident" || space[0].value.toLowerCase() !== "in" || !space.slice(1).every((token) => token.type === "ident" && COLOUR_SPACES.has(token.value.toLowerCase()))) return null;
		const sides = groups.slice(1).map((group) => {
			const last = group.at(-1);
			if (last?.type === "percentage" && last.number !== void 0 && last.number >= 0 && last.number <= 100) {
				const own = colour$1(group.slice(0, -1), ctx, depth + 1);
				return own === null ? null : `${own} ${last.value}`;
			}
			return colour$1(group, ctx, depth + 1);
		});
		if (sides.some((side) => side === null)) return null;
		return `color-mix(in ${space.slice(1).map((token) => token.value.toLowerCase()).join(" ")},${sides.join(",")})`;
	}
	return null;
}
function nameIn(args) {
	const inside = trim(args);
	return inside.length === 1 && inside[0].type === "ident" ? inside[0].value : null;
}
function variable(args) {
	const name = nameIn(args);
	return name?.startsWith("--") && SAFE_IDENT.test(name.slice(2)) && referable(name.slice(2)) ? `var(${name})` : null;
}
function ofLamp(args) {
	const name = nameIn(args);
	return name !== null && isLiveLamp(name) ? `var(${name},var(--c-primary))` : null;
}
function picture(token, tokens, at, files) {
	const isPicture = (address) => PICTURE$1.test(address) || files && assetName(address) !== null;
	if (token.type === "url") return isPicture(token.value) ? {
		text: `url("${token.value}")`,
		end: at
	} : null;
	if (token.type === "function" && token.value.toLowerCase() === "url") {
		const found = argsOf(tokens, at);
		const inside = found ? trim(found.args) : [];
		if (!found || inside.length !== 1 || inside[0].type !== "string" || !isPicture(inside[0].value)) return null;
		return {
			text: `url("${inside[0].value}")`,
			end: found.end
		};
	}
	return null;
}
function gradient$1(args, ctx) {
	const out = [];
	for (const group of splitCommas(args)) {
		const pieces = [];
		let at = 0;
		while (at < group.length) {
			const token = group[at];
			if (token.type === "space") {
				pieces.push(" ");
				at += 1;
				continue;
			}
			if (token.type === "ident" && GRADIENT_WORDS.has(token.value.toLowerCase())) {
				pieces.push(token.value.toLowerCase());
				at += 1;
				continue;
			}
			if (isAngle(token)) {
				pieces.push(token.value.toLowerCase());
				at += 1;
				continue;
			}
			if (token.type === "percentage" || token.type === "number" && token.number === 0) {
				pieces.push(token.value);
				at += 1;
				continue;
			}
			if (token.type === "dimension") {
				const own = length$1(token, [-2e3, 2e3]);
				if (own === null) return null;
				pieces.push(own);
				at += 1;
				continue;
			}
			const end = token.type === "function" ? argsOf(group, at)?.end ?? -1 : at;
			if (end < 0) return null;
			const own = colour$1(group.slice(at, end + 1), ctx);
			if (own === null) return null;
			pieces.push(own);
			at = end + 1;
		}
		out.push(join(pieces));
	}
	return out.join(",");
}
function shadow(groups, ctx) {
	const out = [];
	const box = ctx.spec.shadow === "box";
	for (const group of groups) {
		if (group.length === 1 && group[0].type === "ident" && group[0].value.toLowerCase() === "none") {
			out.push("none");
			continue;
		}
		const lengths = [];
		const values = [];
		let tint = null;
		let inset = false;
		let at = 0;
		while (at < group.length) {
			const token = group[at];
			if (token.type === "space") {
				at += 1;
				continue;
			}
			if (box && token.type === "ident" && token.value.toLowerCase() === "inset" && !inset) {
				inset = true;
				at += 1;
				continue;
			}
			if (token.type === "dimension" && unitOf(LENGTH_UNITS, token.unit) !== void 0 || token.type === "number" && token.number === 0) {
				values.push((token.number ?? 0) * (unitOf(LENGTH_UNITS, token.unit) ?? 1));
				lengths.push(token.type === "number" ? "0" : token.value.toLowerCase());
				at += 1;
				continue;
			}
			if (tint !== null) return null;
			const end = token.type === "function" ? argsOf(group, at)?.end ?? -1 : at;
			if (end < 0) return null;
			tint = colour$1(group.slice(at, end + 1), ctx);
			if (tint === null) return null;
			at = end + 1;
		}
		const most = box ? 4 : 3;
		if (lengths.length < 2 || lengths.length > most) return null;
		const [x, y, blur = 0, spread = 0] = values;
		if (Math.abs(x) > SHADOW_BOUNDS.offset || Math.abs(y) > SHADOW_BOUNDS.offset || blur < 0 || blur > SHADOW_BOUNDS.blur || Math.abs(spread) > SHADOW_BOUNDS.spread) return null;
		out.push([
			inset ? "inset" : "",
			...lengths,
			tint ?? ""
		].filter(Boolean).join(" "));
	}
	return out.join(",");
}
// src/theme/css/own-colours.ts
var CLEAR = {
	r: 0,
	g: 0,
	b: 0,
	a: 0
};
var NAMED$2 = Object.freeze({
	black: "000000",
	white: "ffffff",
	red: "ff0000",
	green: "008000",
	blue: "0000ff",
	yellow: "ffff00",
	orange: "ffa500",
	purple: "800080",
	pink: "ffc0cb",
	brown: "a52a2a",
	gray: "808080",
	grey: "808080",
	silver: "c0c0c0",
	gold: "ffd700",
	navy: "000080",
	teal: "008080",
	olive: "808000",
	maroon: "800000",
	lime: "00ff00",
	aqua: "00ffff",
	cyan: "00ffff",
	magenta: "ff00ff",
	fuchsia: "ff00ff",
	indigo: "4b0082",
	violet: "ee82ee",
	coral: "ff7f50",
	salmon: "fa8072",
	tomato: "ff6347",
	crimson: "dc143c",
	khaki: "f0e68c",
	beige: "f5f5dc",
	ivory: "fffff0",
	linen: "faf0e6",
	lavender: "e6e6fa",
	plum: "dda0dd",
	orchid: "da70d6",
	tan: "d2b48c",
	chocolate: "d2691e",
	sienna: "a0522d",
	peru: "cd853f",
	wheat: "f5deb3",
	snow: "fffafa",
	honeydew: "f0fff0",
	mintcream: "f5fffa",
	azure: "f0ffff",
	aliceblue: "f0f8ff",
	ghostwhite: "f8f8ff",
	whitesmoke: "f5f5f5",
	seashell: "fff5ee",
	oldlace: "fdf5e6",
	floralwhite: "fffaf0",
	cornsilk: "fff8dc",
	lemonchiffon: "fffacd",
	darkgreen: "006400",
	darkblue: "00008b",
	darkred: "8b0000",
	darkgray: "a9a9a9",
	darkgrey: "a9a9a9",
	lightgray: "d3d3d3",
	lightgrey: "d3d3d3",
	dimgray: "696969",
	dimgrey: "696969",
	slategray: "708090",
	slategrey: "708090",
	steelblue: "4682b4",
	skyblue: "87ceeb",
	royalblue: "4169e1",
	midnightblue: "191970",
	forestgreen: "228b22",
	seagreen: "2e8b57",
	limegreen: "32cd32",
	springgreen: "00ff7f",
	turquoise: "40e0d0",
	firebrick: "b22222",
	darkorange: "ff8c00",
	goldenrod: "daa520",
	rebeccapurple: "663399",
	hotpink: "ff69b4",
	deeppink: "ff1493"
});
function hexOf(digits) {
	const full = digits.length <= 4 ? [...digits].map((digit) => digit + digit).join("") : digits;
	const [r = 0, g = 0, b = 0, a = 1] = [
		0,
		2,
		4,
		6
	].slice(0, full.length / 2).map((at) => parseInt(full.slice(at, at + 2), 16) / 255);
	return {
		r,
		g,
		b,
		a
	};
}
var within$2 = (value) => Math.min(1, Math.max(0, value));
var toScreen = (light) => within$2(light <= .0031308 ? 12.92 * light : 1.055 * light ** (1 / 2.4) - .055);
var toLight = (screen) => screen <= .04045 ? screen / 12.92 : ((screen + .055) / 1.055) ** 2.4;
function fromHsl(hue, saturation, lightness) {
	const own = (n) => {
		const k = (n + hue / 30) % 12;
		return lightness - saturation * Math.min(lightness, 1 - lightness) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
	};
	return [
		own(0),
		own(8),
		own(4)
	];
}
function fromHwb(hue, white, black) {
	if (white + black >= 1) return Array(3).fill(white / (white + black));
	return fromHsl(hue, 1, .5).map((channel) => channel * (1 - white - black) + white);
}
function fromLab(lightness, a, b) {
	const y = (lightness + 16) / 116;
	const own = (t) => t > 6 / 29 ? t ** 3 : 3 * (6 / 29) ** 2 * (t - 4 / 29);
	const [X, Y, Z] = [
		.9642956 * own(y + a / 500),
		own(y),
		.8251046 * own(y - b / 200)
	];
	return [
		3.1338561 * X - 1.6168667 * Y - .4906146 * Z,
		-.9787684 * X + 1.9161415 * Y + .033454 * Z,
		.0719453 * X - .2289914 * Y + 1.4052427 * Z
	].map(toScreen);
}
function fromOklab(lightness, a, b) {
	const [l, m, s] = [
		lightness + .3963377774 * a + .2158037573 * b,
		lightness - .1055613458 * a - .0638541728 * b,
		lightness - .0894841775 * a - 1.291485548 * b
	].map((own) => own ** 3);
	return [
		4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
		-.0041960863 * l - .7034186147 * m + 1.707614701 * s
	].map(toScreen);
}
function toOklab({ r, g, b }) {
	const [R, G, B] = [
		r,
		g,
		b
	].map(toLight);
	const [l, m, s] = [
		.4122214708 * R + .5363325363 * G + .0514459929 * B,
		.2119034982 * R + .6806995451 * G + .1073969566 * B,
		.0883024619 * R + .2817188376 * G + .6299787005 * B
	].map(Math.cbrt);
	return [
		.2104542553 * l + .793617785 * m - .0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + .4505937099 * s,
		.0259040371 * l + .7827717662 * m - .808675766 * s
	];
}
var around = (chroma, hue) => [chroma * Math.cos(hue * Math.PI / 180), chroma * Math.sin(hue * Math.PI / 180)];
var WAYS = {
	rgb: {
		of: [
			255,
			255,
			255
		],
		read: (r, g, b) => [
			r / 255,
			g / 255,
			b / 255
		]
	},
	hsl: {
		of: [
			"hue",
			100,
			100
		],
		read: (h, s, l) => fromHsl(h, within$2(s / 100), within$2(l / 100))
	},
	hwb: {
		of: [
			"hue",
			100,
			100
		],
		read: (h, w, b) => fromHwb(h, within$2(w / 100), within$2(b / 100))
	},
	lab: {
		of: [
			100,
			125,
			125
		],
		read: fromLab
	},
	lch: {
		of: [
			100,
			150,
			"hue"
		],
		read: (l, c, h) => fromLab(l, ...around(c, h))
	},
	oklab: {
		of: [
			1,
			.4,
			.4
		],
		read: fromOklab
	},
	oklch: {
		of: [
			1,
			.4,
			"hue"
		],
		read: (l, c, h) => fromOklab(l, ...around(c, h))
	}
};
var wayOf = (name) => name.replace(/^(rgb|hsl)a$/, "$1");
function written$3(name, args) {
	const way = WAYS[wayOf(name)];
	const parts = args.split(/[\s,/]+/).filter(Boolean);
	if (!way || parts.length < 3) return null;
	const read = (part, of) => {
		const [, number, unit] = /^([-+]?[\d.]+(?:e[-+]?\d+)?)(%|[a-z]*)$/i.exec(part) ?? [];
		if (number === void 0) return part === "none" ? 0 : NaN;
		if (of === "hue") return (Number(number) * (ANGLE_UNITS[unit || "deg"] ?? NaN) % 360 + 360) % 360;
		return unit === "%" ? Number(number) / 100 * of : Number(number);
	};
	const [r, g, b] = way.read(...way.of.map((of, at) => read(parts[at], of))).map(within$2);
	const a = parts[3] === void 0 ? 1 : within$2(read(parts[3], 1));
	return [
		r,
		g,
		b,
		a
	].every(Number.isFinite) ? {
		r,
		g,
		b,
		a
	} : null;
}
function closeOf(text, start) {
	let depth = 1;
	for (let at = start; at < text.length; at += 1) if (text[at] === "\"") at = Math.max(at, text.indexOf("\"", at + 1));
	else if (text[at] === "(") depth += 1;
	else if (text[at] === ")" && (depth -= 1) === 0) return at;
	return text.length;
}
function commas(text) {
	const out = [""];
	for (let at = 0; at < text.length; at += 1) {
		const end = text[at] === "(" ? closeOf(text, at + 1) + 1 : at + 1;
		if (text[at] === ",") out.push("");
		else out[out.length - 1] += text.slice(at, end);
		at = end - 1;
	}
	return out.map((part) => part.trim());
}
var DEPTH = 12;
var MOST_MIXED = 12;
var mostBeside = (others) => Math.max(MOST_MIXED, Math.floor(MOST_MIXED ** 2 / Math.max(1, others)));
var fewOf = (colours, known, most) => known.few?.(colours, most) ?? colours;
function once$1(what, known, read) {
	const before = known.read?.get(what);
	if (before) return before;
	known.read?.set(what, []);
	const colours = fewOf(read(), known);
	known.read?.set(what, colours);
	return colours;
}
function mixed(args, known, depth) {
	const [space = "", ...sides] = commas(args);
	const [one, other] = sides.map((side) => {
		const [, colour = "", percent] = /^(.*?)(?:\s+([\d.]+)%)?$/.exec(side);
		return {
			all: coloursIn$1(colour, known, depth + 1),
			percent: percent === void 0 ? null : Number(percent)
		};
	});
	if (!one || !other) return [];
	const p = one.percent ?? (other.percent === null ? 50 : 100 - other.percent);
	const q = other.percent ?? 100 - p;
	if (p + q === 0) return [];
	const eye = !/^in (srgb|hsl|hwb)\b/.test(space);
	const bent = (own) => {
		const [r, g, b] = toOklab(own);
		return eye ? {
			r,
			g,
			b,
			a: own.a
		} : own;
	};
	const others = fewOf(other.all, known, mostBeside(one.all.length)).map(bent);
	return fewOf(one.all, known, mostBeside(other.all.length)).map(bent).flatMap((a) => others.map((b) => {
		const own = mix(a, p / 100, b, q / 100);
		if (!eye || own.a === 0) return own;
		const [r, g, bl] = fromOklab(own.r, own.g, own.b);
		return {
			r,
			g,
			b: bl,
			a: own.a
		};
	}));
}
function coloursIn$1(value, known, depth = 0) {
	return depth > DEPTH ? [] : once$1(value, known, () => readIn(value, known, depth));
}
function readIn(value, known, depth) {
	const found = [];
	const piece = /#([0-9a-f]{3,8})\b|([a-z][a-z-]*)(\()?/gi;
	for (let match = piece.exec(value); match; match = piece.exec(value)) {
		const name = match[2]?.toLowerCase();
		if (match[1] !== void 0) {
			found.push(hexOf(match[1]));
			continue;
		}
		if (name === void 0) continue;
		if (!match[3]) {
			if (Object.hasOwn(NAMED$2, name)) found.push(hexOf(NAMED$2[name]));
			else if (name === "transparent") found.push(CLEAR);
			else if (name === "currentcolor") found.push(...known.letters);
			continue;
		}
		const end = closeOf(value, piece.lastIndex);
		const args = value.slice(piece.lastIndex, end);
		piece.lastIndex = end + 1;
		if (name === "url") {
			const file = assetName(args.slice(1, -1));
			if (file !== null) found.push(...known.pictures?.(file) ?? []);
			continue;
		}
		if (name === "var") {
			const [reference = "", ...instead] = commas(args);
			found.push(...once$1(args, known, () => {
				const values = known.valuesOf(reference);
				return (values.length > 0 ? values : [instead.join(",")]).flatMap((own) => coloursIn$1(own, known, depth + 1));
			}));
		} else if (name === "color-mix") found.push(...mixed(args, known, depth));
		else if (Object.hasOwn(WAYS, wayOf(name))) found.push(...[written$3(name, args)].filter((own) => own !== null));
		else found.push(...coloursIn$1(args, known, depth + 1));
	}
	return found;
}
var BENDS$1 = {
	brightness: (channel, by) => channel * by,
	contrast: (channel, by) => (channel - .5) * by + .5,
	saturate: (channel, by, light) => light + (channel - light) * by,
	grayscale: (channel, by, light) => channel + (light - channel) * by
};
function bentBy(filter) {
	const bends = [...filter.matchAll(/\b(brightness|contrast|saturate|grayscale)\(([-+\d.e]+)(%?)\)/g)].map(([, name, number, percent]) => ({
		bend: BENDS$1[name],
		by: Number(number) / (percent ? 100 : 1)
	}));
	if (bends.length === 0) return null;
	return (colour) => bends.reduce(({ r, g, b, a }, { bend, by }) => {
		const light = .2126 * r + .7152 * g + .0722 * b;
		return {
			r: within$2(bend(r, by, light)),
			g: within$2(bend(g, by, light)),
			b: within$2(bend(b, by, light)),
			a
		};
	}, colour);
}
// src/theme/css/parts.ts
var PART_NAMES_1 = Object.freeze([
	"page",
	"rail",
	"rail-item",
	"nav-bar",
	"nav-item",
	"header",
	"greeting",
	"date",
	"chip",
	"section",
	"section-title",
	"section-count",
	"hero",
	"hero-title",
	"hero-number",
	"hero-unit",
	"hero-line",
	"hero-stat",
	"tile",
	"tile-icon",
	"tile-name",
	"tile-state",
	"tile-value",
	"slider",
	"slider-fill",
	"slider-track",
	"flow",
	"chart",
	"chart-line",
	"chart-area",
	"mood",
	"person",
	"variable",
	"timeline-item",
	"chart-strip",
	"rest",
	"rest-clock",
	"rest-date",
	"rest-weather",
	"rest-stat",
	"kiosk-lock",
	"wall-message",
	"camera",
	"camera-badge",
	"camera-meta"
]);
var BLOCK_PARTS = Object.freeze([
	"block-stack",
	"block-row",
	"block-grid",
	"block-layer",
	"block-spacer",
	"block-icon",
	"block-name",
	"block-state",
	"block-value",
	"block-text",
	"block-image",
	"block-chart",
	"block-bar",
	"block-ring",
	"block-chip",
	"block-slider",
	"block-dial",
	"block-toggle",
	"block-buttons"
]);
var TEMPLATE_PARTS = [
	"tpl",
	"block",
	...BLOCK_PARTS
];
var ADDED = {
	tile: [
		"tile-inside",
		"tile-backdrop",
		"tile-head",
		"tile-text",
		"tile-controls",
		"tile-picture",
		"camera-frame",
		...TEMPLATE_PARTS
	],
	section: [
		"section-backdrop",
		"section-head",
		"section-icon"
	],
	hero: ["hero-inside", "hero-backdrop"],
	page: ["page-backdrop"],
	rest: ["rest-backdrop", "rest-inside"],
	popup: ["popup-backdrop"]
};
var PLAN_PARTS = Object.freeze([
	"plan-drawing",
	"plan-room",
	"plan-item",
	"plan-name",
	"plan-value"
]);
var ADDED_PLAIN = [
	"list",
	"list-item",
	...PLAN_PARTS
];
var IN_BOTH = /* @__PURE__ */ new Set([
	...ADDED_PLAIN,
	"tile-picture",
	...TEMPLATE_PARTS
]);
var INSIDE_TOO = {
	tile: [
		"tile-icon",
		"tile-name",
		"tile-state",
		"tile-value"
	],
	section: ["section-title", "section-count"],
	hero: [
		"hero-title",
		"hero-number",
		"hero-unit",
		"hero-line",
		"hero-stat"
	],
	rest: [
		"rest-clock",
		"rest-date",
		"rest-weather",
		"rest-stat"
	]
};
var PART_NAMES = Object.freeze([
	...PART_NAMES_1,
	...Object.values(ADDED).flat(),
	...ADDED_PLAIN
]);
var STATE_NAMES = Object.freeze([
	"on",
	"off",
	"alert",
	"warn",
	"unavailable",
	"wide",
	"active",
	"own-colour",
	"night",
	"frameless",
	"panel"
]);
var KIND_STATES = Object.freeze(Object.keys({
	light: true,
	switch: true,
	sensor: true,
	multi: true,
	tank: true,
	button: true,
	generic: true,
	flow: true,
	climate: true,
	cover: true,
	media: true,
	guard: true,
	fan: true,
	vacuum: true,
	appliance: true,
	charger: true,
	car: true,
	mower: true,
	fridge: true,
	cooking: true,
	humidity: true,
	camera: true,
	widget: true
}).map((kind) => `kind-${kind}`));
var ONLY_ON = new Map([["camera-frame", ["kind-camera"]], ...TEMPLATE_PARTS.map((name) => [name, []])]);
var kindsFor = (part) => ONLY_ON.get(part) ?? null;
var FREE_STATE = "free";
var OUTER_PARTS = Object.freeze([
	"tile-inside",
	"section-head",
	"section-backdrop",
	"hero-inside",
	"page-backdrop",
	"rest-inside",
	"rest-backdrop",
	"popup-backdrop"
]);
var HOLDING_PARTS = Object.freeze([
	"tile-inside",
	"tile-head",
	"tile-text",
	"section-head",
	"hero-inside",
	"rest-inside",
	"tpl",
	"block",
	"block-stack",
	"block-row",
	"block-grid",
	"block-layer",
	"block-ring",
	"block-dial"
]);
var BOX_PARTS = Object.freeze([
	"tile",
	"section",
	"hero",
	"page",
	"rest"
]);
var CONTROL_PARTS = Object.freeze(["tile-controls", "hero-stat"]);
var CONTAINER_PARTS = Object.freeze([
	"page",
	"rail",
	"nav-bar",
	"header",
	"section",
	"hero",
	"tile",
	"slider",
	"chart",
	"rest",
	"camera",
	"list",
	"plan-drawing"
]);
var PICTURE_PARTS = Object.freeze([
	"page",
	"section",
	"hero",
	"rest"
]);
var PARTS_1 = new Set(PART_NAMES_1);
var PARTS$1 = new Set(PART_NAMES);
var STATES_1 = new Set(STATE_NAMES);
var STATES = /* @__PURE__ */ new Set([...STATE_NAMES, ...KIND_STATES]);
var PLACES = new Map([ADDED, INSIDE_TOO].flatMap((table) => Object.entries(table).flatMap(([place, names]) => names.map((name) => [name, place]))));
var isPart = (name, version = 1) => (version >= 2 ? PARTS$1 : PARTS_1).has(name);
var isState = (name, version = 1) => (version >= 2 ? STATES : STATES_1).has(name);
var placeOf$1 = (part) => PLACES.get(part) ?? null;
var onlyFree = (part) => PARTS$1.has(part) && !PARTS_1.has(part) && !IN_BOTH.has(part);
var isRestPart = (name) => name === "rest" || name.startsWith("rest-");
// src/theme/css/container.ts
var MOST$7 = 1e4;
var PREFIXES = [
	"min-",
	"max-",
	""
];
var size$1 = (token) => {
	const n = token?.number ?? -1;
	if (token?.type === "number") return n === 0 ? "0" : null;
	return token?.type === "dimension" && unitOf(LENGTH_UNITS, token.unit) !== void 0 && n >= 0 && n <= MOST$7 ? token.value.toLowerCase() : null;
};
var asked = (token, prefixes) => {
	const name = token?.type === "ident" ? token.value.toLowerCase() : "";
	return CONTAINER_ASKS.some((own) => prefixes.some((prefix) => name === `${prefix}${own}`)) ? name : null;
};
function question(tokens) {
	const parts = [];
	tokens.forEach((token, at) => {
		const before = tokens[at - 1];
		if (token.type === "delim" && token.value === "=" && before?.type === "delim" && ["<", ">"].includes(before.value)) parts[parts.length - 1] = {
			...before,
			value: `${before.value}=`
		};
		else if (token.type !== "space") parts.push(token);
	});
	const sign = (at) => parts[at]?.type === "delim" && /^([<>]=?|=)$/.test(parts[at].value) ? parts[at].value : "";
	const [first, second, third] = parts;
	const written = (...pieces) => pieces.includes(null) || pieces.includes("") ? null : `(${pieces.join("")})`;
	if (parts.length === 3 && second.type === "colon") return written(asked(first, PREFIXES), ":", size$1(third));
	if (parts.length === 3) return written(asked(first, [""]), sign(1), size$1(third)) ?? written(size$1(first), sign(1), asked(third, [""]));
	if (parts.length !== 5 || sign(1) === "=" || sign(1)[0] !== sign(3)[0]) return null;
	return written(size$1(first), sign(1), asked(third, [""]), sign(3), size$1(parts[4]));
}
function containerCondition(prelude) {
	const parts = trim(prelude);
	const questions = [];
	const words = [];
	let at = 0;
	const skip = () => {
		while (parts[at]?.type === "space") at += 1;
	};
	do {
		let word = "";
		if (parts[at]?.type === "ident") {
			word = parts[at].value.toLowerCase();
			at += 1;
			skip();
		}
		const end = parts.findIndex((token, index) => index > at && token.type === ")");
		const own = parts[at]?.type === "(" && end > 0 ? question(parts.slice(at + 1, end)) : null;
		if (own === null) return null;
		words.push(word);
		questions.push(own);
		at = end + 1;
		skip();
	} while (at < parts.length);
	const [first, ...rest] = words;
	if (!(first === "" || first === "not" && rest.length === 0) || !(rest.every((word) => word === "and") || rest.every((word) => word === "or"))) return null;
	return questions.map((own, index) => words[index] === "" ? own : `${words[index]} ${own}`).join(" ");
}
// src/theme/css/free-places.ts
var NOTHING_FREE = Object.freeze({
	tile: Object.freeze([]),
	section: false,
	hero: false,
	page: false,
	rest: false,
	popup: false
});
// src/theme/css/reckon.ts
var DEEPEST = 2;
var HAIR = 1e-9;
var NONE$1 = {
	length: 0,
	percentage: 0,
	box: 0
};
var reach = (range) => range ? Math.max(Math.abs(range[0]), Math.abs(range[1])) + HAIR : -1;
var times = (size, by) => by === 0 ? 0 : size * by;
var factor = (text, n) => ({
	text,
	factor: true,
	alone: true,
	low: n,
	high: n,
	most: NONE$1
});
var known$1 = (text, low, high, bounds) => {
	const most = Math.max(Math.abs(low), Math.abs(high));
	return most <= reach(bounds.em ?? bounds.length) ? {
		text,
		factor: false,
		alone: true,
		low,
		high,
		most: {
			...NONE$1,
			length: most
		}
	} : null;
};
var share = (text, n, unit, range) => Math.abs(n) <= reach(range) ? {
	text,
	factor: false,
	alone: true,
	low: n < 0 ? -Infinity : 0,
	high: n > 0 ? Infinity : 0,
	most: {
		...NONE$1,
		[unit]: Math.abs(n)
	}
} : null;
var unitIn = (bounds, unit) => bounds.em ? unitOf({
	em: 1,
	rem: 1
}, unit) : unitOf(LENGTH_UNITS, unit);
function value$1(token, bounds) {
	const n = token.number;
	if (n === void 0 || !Number.isFinite(n)) return null;
	const text = token.value.toLowerCase();
	if (token.type === "number") return factor(text, n);
	if (token.type === "percentage") return bounds.em ? known$1(text, n / 100, n / 100, bounds) : share(text, n, "percentage", bounds.percentage);
	if (BOX_UNITS.includes(token.unit ?? "")) return bounds.across && !ACROSS_UNITS.includes(token.unit) ? null : share(text, n, "box", bounds.box);
	const unit = unitIn(bounds, token.unit);
	return unit === void 0 ? null : known$1(text, n * unit, n * unit, bounds);
}
function ofTheme(args, bounds) {
	const text = variable(args);
	const kind = text === null ? void 0 : entryOf(text.slice(6, -1))?.kind;
	if (text === null || kind?.kind !== "size" && kind?.kind !== "corner") return null;
	const unit = kind.kind === "corner" ? "px" : kind.unit;
	if (unit === "%") return bounds.em || Math.abs(kind.min) > reach(bounds.percentage) ? null : share(text, kind.max, "percentage", bounds.percentage);
	const each = unitIn(bounds, unit);
	return each === void 0 ? null : known$1(text, kind.min * each, kind.max * each, bounds);
}
var more = (a, b) => ({
	length: a.most.length + b.most.length,
	percentage: a.most.percentage + b.most.percentage,
	box: a.most.box + b.most.box
});
function added(a, b, less) {
	if (b === null || a.factor !== b.factor) return null;
	return {
		text: `${a.text} ${less ? "-" : "+"} ${b.text}`,
		factor: a.factor,
		alone: false,
		low: a.low + (less ? -b.high : b.low),
		high: a.high + (less ? -b.low : b.high),
		most: more(a, b)
	};
}
function multiplied(a, b, by) {
	if (b === null || (by === "/" ? !b.factor || b.low === 0 : !a.factor && !b.factor)) return null;
	const [size, number] = b.factor ? [a, by === "/" ? 1 / b.low : b.low] : [b, a.low];
	const ends = [times(size.low, number), times(size.high, number)];
	const all = Math.abs(number);
	return {
		text: `${a.text} ${by} ${b.text}`,
		factor: a.factor && b.factor,
		alone: false,
		low: Math.min(...ends),
		high: Math.max(...ends),
		most: {
			length: size.most.length * all,
			percentage: size.most.percentage * all,
			box: size.most.box * all
		}
	};
}
function sum(tokens, bounds, depth) {
	const parts = trim(tokens);
	let at = 0;
	const spaces = () => {
		const from = at;
		while (parts[at]?.type === "space") at += 1;
		return at > from;
	};
	const sign = (which) => parts[at]?.type === "delim" && which.includes(parts[at].value) ? parts[at].value : null;
	const one = () => {
		const token = parts[at];
		if (token === void 0) return null;
		if (token.type !== "function" && token.type !== "(") {
			at += 1;
			return value$1(token, bounds);
		}
		const found = argsOf(parts, at);
		if (!found) return null;
		at = found.end + 1;
		if (token.type === "function") return called(token.value.toLowerCase(), found.args, bounds, depth);
		const own = depth < DEEPEST ? sum(found.args, bounds, depth + 1) : null;
		return own && {
			...own,
			text: `(${own.text})`
		};
	};
	const product = () => {
		let own = one();
		while (own !== null) {
			const from = at;
			spaces();
			const by = sign("*/");
			if (by === null) {
				at = from;
				break;
			}
			at += 1;
			spaces();
			own = multiplied(own, one(), by);
		}
		return own;
	};
	let own = product();
	while (own !== null && at < parts.length) {
		const before = spaces();
		const which = sign("+-");
		at += 1;
		own = before && which !== null && spaces() ? added(own, product(), which === "-") : null;
	}
	return own;
}
function called(name, args, bounds, depth) {
	if (name === "var") return ofTheme(args, bounds);
	if (depth >= DEEPEST) return null;
	const sides = splitCommas(args);
	if (name === "calc") {
		const own = sides.length === 1 ? sum(args, bounds, depth + 1) : null;
		return own === null || own.alone ? null : {
			...own,
			text: `calc(${own.text})`
		};
	}
	if (name !== "min" && name !== "max" && name !== "clamp") return null;
	if (name === "clamp" ? sides.length !== 3 : sides.length < 2) return null;
	const own = [];
	for (const side of sides) {
		const next = sum(side, bounds, depth + 1);
		if (next === null || next.factor !== (own[0] ?? next).factor) return null;
		own.push(next);
	}
	const ends = (which) => {
		const all = own.map((side) => side[which]);
		return name === "min" ? Math.min(...all) : name === "max" ? Math.max(...all) : Math.max(all[0], Math.min(all[1], all[2]));
	};
	const most = (unit) => Math.max(...own.map((side) => side.most[unit]));
	return {
		text: `${name}(${own.map((side) => side.text).join(",")})`,
		factor: own[0].factor,
		alone: false,
		low: ends("low"),
		high: ends("high"),
		most: {
			length: most("length"),
			percentage: most("percentage"),
			box: most("box")
		}
	};
}
function fits$1(own, bounds) {
	const range = bounds.em ?? bounds.length ?? [0, 0];
	const over = (most, within) => most > 0 && most > reach(within);
	if (own.factor || over(own.most.length, range) || over(own.most.percentage, bounds.percentage) || over(own.most.box, bounds.box)) return false;
	const least = own.low >= range[0] - HAIR;
	if (own.most.percentage === 0 && own.most.box === 0) return least && own.high <= range[1] + HAIR;
	return own.high >= range[0] - HAIR && own.low <= range[1] + HAIR && (least || !bounds.floor);
}
function reckoned(tokens, at, bounds) {
	const token = tokens[at];
	if (token.type === "dimension" && BOX_UNITS.includes(token.unit ?? "")) {
		const own = value$1(token, bounds);
		const [least, most] = bounds.box ?? [0, 0];
		return own && token.number >= least && token.number <= most && fits$1(own, bounds) ? {
			text: own.text,
			end: at
		} : null;
	}
	const found = token.type === "function" ? argsOf(tokens, at) : null;
	const own = found ? called(token.value.toLowerCase(), found.args, bounds, 0) : null;
	return own && fits$1(own, bounds) ? {
		text: own.text,
		end: found.end
	} : null;
}
// src/theme/css/inside-values.ts
var MOST_TRACKS = 24;
var MOST_REPEAT = 12;
var MOST_FR = 100;
var MOST_LINE = 24;
var MOST_SPAN = 12;
var MOST_CELLS = 6;
var TAG$1 = /^[A-Za-z0-9]{4}$/;
var MOST_AXIS = 1e3;
var MOST_FEATURE = 99;
var isWord$1 = (token, word) => token?.type === "ident" && token.value.toLowerCase() === word;
var wordsOf$2 = (tokens) => tokens.filter((token) => token.type !== "space");
var isNone = (tokens) => tokens.length === 1 && isWord$1(tokens[0], "none");
var within$1 = (n, [least, most]) => n >= least && n <= most;
function sizeAt(tokens, at, bounds) {
	const token = tokens[at];
	if (token.type === "number") return token.number === 0 && bounds.length && within$1(0, bounds.length) ? {
		text: "0",
		end: at
	} : null;
	if (token.type === "percentage") return bounds.percentage && within$1(token.number, bounds.percentage) ? {
		text: token.value,
		end: at
	} : null;
	const own = length$1(token, bounds.length);
	return own !== null ? {
		text: own,
		end: at
	} : reckoned(tokens, at, bounds);
}
function sizes(tokens, bounds, words = []) {
	const out = [];
	for (let at = 0; at < tokens.length; at += 1) {
		const token = tokens[at];
		if (token.type === "space") continue;
		if (token.type === "ident" && words.includes(token.value.toLowerCase())) {
			out.push(token.value.toLowerCase());
			continue;
		}
		const own = sizeAt(tokens, at, bounds);
		if (own === null) return null;
		out.push(own.text);
		at = own.end;
	}
	return out;
}
var between = (list, least, most) => list !== null && list.length >= least && list.length <= most ? list : null;
function track(token, args, ctx) {
	const { keywords, length: bounds, percentage } = ctx.spec;
	if (args !== null) {
		const name = token.value.toLowerCase();
		const sides = splitCommas(args);
		if (sides.length !== (name === "minmax" ? 2 : name === "fit-content" ? 1 : -1)) return null;
		const own = sides.map((side) => {
			const reached = side.length > 0 ? reckoned(side, 0, ctx.spec) : null;
			if (reached) return reached.end === side.length - 1 ? reached.text : null;
			return side.length === 1 && side[0].type !== "function" ? track(side[0], null, ctx) : null;
		});
		return own.includes(null) ? null : `${name}(${own.join(",")})`;
	}
	const n = token.number;
	if (token.type === "ident") {
		const lower = token.value.toLowerCase();
		return lower !== "none" && keywords?.includes(lower) ? lower : null;
	}
	if (token.type === "number") return n === 0 ? "0" : null;
	if (token.type === "percentage") return percentage && n >= percentage[0] && n <= percentage[1] ? token.value : null;
	if (token.type !== "dimension") return null;
	if (token.unit === "fr") return n >= 0 && n <= MOST_FR ? token.value.toLowerCase() : null;
	return length$1(token, bounds);
}
function tracks(tokens, ctx, within = false) {
	const parts = trim(tokens);
	if (!within && parts.length === 1 && isWord$1(parts[0], "none")) return ctx.spec.keywords?.includes("none") ? {
		text: "none",
		count: 0
	} : null;
	const out = [];
	let count = 0;
	for (let at = 0; at < parts.length; at += 1) {
		const token = parts[at];
		if (token.type === "space") continue;
		if (token.type === "[") {
			const end = parts.findIndex((other, index) => index > at && other.type === "]");
			const names = end < 0 ? [] : wordsOf$2(parts.slice(at + 1, end));
			if (names.length === 0 || !names.every((name) => name.type === "ident" && SAFE_IDENT.test(name.value))) return null;
			out.push(`[${names.map((name) => name.value).join(" ")}]`);
			at = end;
			continue;
		}
		const reached = reckoned(parts, at, ctx.spec);
		if (reached) {
			out.push(reached.text);
			count += 1;
			at = reached.end;
			continue;
		}
		if (token.type !== "function") {
			const own = track(token, null, ctx);
			if (own === null) return null;
			out.push(own);
			count += 1;
			continue;
		}
		const found = argsOf(parts, at);
		if (!found) return null;
		if (token.value.toLowerCase() === "repeat") {
			const comma = found.args.findIndex((other) => other.type === "comma");
			const times = wordsOf$2(found.args.slice(0, Math.max(comma, 0)));
			const own = within || comma < 0 ? null : tracks(found.args.slice(comma + 1), ctx, true);
			const often = times.length === 1 && times[0].type === "number" ? times[0].number : 0;
			if (own === null || own.count === 0 || !Number.isInteger(often) || often < 1 || often > MOST_REPEAT) return null;
			out.push(`repeat(${often},${own.text})`);
			count += often * own.count;
		} else {
			const own = track(token, found.args, ctx);
			if (own === null) return null;
			out.push(own);
			count += 1;
		}
		at = found.end;
	}
	return out.length > 0 && count <= MOST_TRACKS ? {
		text: out.join(" "),
		count
	} : null;
}
function areas(tokens) {
	const rows = wordsOf$2(tokens);
	if (rows.length === 1 && isWord$1(rows[0], "none")) return "none";
	if (rows.length === 0 || rows.length > MOST_CELLS) return null;
	const cells = rows.map((row) => row.type === "string" ? row.value.trim().split(/\s+/) : []);
	const wide = cells[0].length;
	if (wide === 0 || wide > MOST_CELLS || !cells.every((row) => row.length === wide && row.every((cell) => /^\.+$/.test(cell) || SAFE_IDENT.test(cell)))) return null;
	return cells.map((row) => `"${row.join(" ")}"`).join(" ");
}
function lines(tokens, ctx) {
	const groups = [[]];
	for (const token of wordsOf$2(tokens)) if (token.type === "delim" && token.value === "/") groups.push([]);
	else groups.at(-1).push(token);
	if (groups.length > (ctx.spec.most ?? 1)) return null;
	const own = groups.map((group) => {
		const [first, second] = group;
		if (isWord$1(first, "span")) return group.length === 2 && second.type === "number" && Number.isInteger(second.number) && second.number >= 1 && second.number <= MOST_SPAN ? `span ${second.number}` : null;
		if (group.length !== 1) return null;
		if (first.type === "ident") return SAFE_IDENT.test(first.value) ? first.value : null;
		const line = first.type === "number" ? first.number : 0;
		return Number.isInteger(line) && line !== 0 && Math.abs(line) <= MOST_LINE ? String(line) : null;
	});
	return own.includes(null) ? null : own.join(" / ");
}
function settings(tokens, ctx) {
	if (trim(tokens).length === 1 && isWord$1(trim(tokens)[0], "normal")) return "normal";
	const groups = splitCommas(tokens).map(wordsOf$2);
	if (groups.length > (ctx.spec.most ?? 1)) return null;
	const axes = ctx.spec.reader === "axes";
	const own = groups.map(([tag, given, ...more]) => {
		if (tag?.type !== "string" || !TAG$1.test(tag.value) || more.length > 0) return null;
		if (given === void 0) return axes ? null : `"${tag.value}"`;
		if (!axes && (isWord$1(given, "on") || isWord$1(given, "off"))) return `"${tag.value}" ${given.value.toLowerCase()}`;
		if (given.type !== "number") return null;
		const n = given.number;
		return (axes ? Math.abs(n) <= MOST_AXIS : Number.isInteger(n) && n >= 0 && n <= MOST_FEATURE) ? `"${tag.value}" ${n}` : null;
	});
	return own.includes(null) ? null : own.join(",");
}
var TURNING = /* @__PURE__ */ new Map([
	["translate", [
		"move",
		1,
		2
	]],
	["translatex", [
		"move",
		1,
		1
	]],
	["translatey", [
		"move",
		1,
		1
	]],
	["translatez", [
		"move",
		1,
		1
	]],
	["translate3d", [
		"move",
		3,
		3
	]],
	["rotate", [
		"turn",
		1,
		1
	]],
	["rotatex", [
		"turn",
		1,
		1
	]],
	["rotatey", [
		"turn",
		1,
		1
	]],
	["rotatez", [
		"turn",
		1,
		1
	]],
	["scale", [
		"scale",
		1,
		2
	]],
	["scalex", [
		"scale",
		1,
		1
	]],
	["scaley", [
		"scale",
		1,
		1
	]],
	["scalez", [
		"scale",
		1,
		1
	]],
	["scale3d", [
		"scale",
		3,
		3
	]],
	["skew", [
		"skew",
		1,
		2
	]],
	["skewx", [
		"skew",
		1,
		1
	]],
	["skewy", [
		"skew",
		1,
		1
	]]
]);
var AXES = [
	"x",
	"y",
	"z"
];
function angle(token, most) {
	if (token?.type === "number") return token.number === 0 ? {
		text: "0deg",
		degrees: 0
	} : null;
	const unit = token?.type === "dimension" ? unitOf(ANGLE_UNITS, token.unit) : void 0;
	const degrees = (token?.number ?? 0) * (unit ?? 0);
	return unit !== void 0 && Math.abs(degrees) <= most ? {
		text: token.value.toLowerCase(),
		degrees
	} : null;
}
var scaled = (token) => token?.type === "number" && Math.abs(token.number) <= TURN_BOUNDS.scale ? token.number : null;
var move = (tokens, bounds, deep) => between(sizes(tokens, deep ? {
	...bounds,
	percentage: void 0,
	box: void 0
} : bounds), 1, 1)?.[0] ?? null;
function transform(tokens, ctx) {
	const parts = trim(tokens);
	if (isNone(parts)) return "none";
	const out = [];
	const size = [
		1,
		1,
		1
	];
	const skew = [0, 0];
	for (let at = 0; at < parts.length; at += 1) {
		const token = parts[at];
		if (token.type === "space") continue;
		const name = token.type === "function" ? token.value.toLowerCase() : "";
		const [takes, least, most] = TURNING.get(name) ?? [
			"move",
			1,
			0
		];
		const found = argsOf(parts, at);
		const args = found ? between(splitCommas(found.args), least, most) : null;
		if (!found || !args) return null;
		at = found.end;
		const axis = Math.max(AXES.indexOf(name.at(-1)), 0);
		const own = args.map((arg, index) => {
			if (takes === "move") return move(arg, ctx.spec, axis + index === 2);
			if (arg.length !== 1) return null;
			if (takes === "scale") {
				const by = scaled(arg[0]);
				if (by === null) return null;
				for (const each of name === "scale" && args.length === 1 ? [0, 1] : [axis + index]) size[each] *= Math.abs(by);
				return arg[0].value;
			}
			const turned = angle(arg[0], TURN_BOUNDS[takes]);
			if (turned && takes === "skew") skew[axis + index] += Math.abs(turned.degrees);
			return turned?.text ?? null;
		});
		if (own.includes(null)) return null;
		out.push(`${name}(${own.join(",")})`);
	}
	return size.every((by) => by <= TURN_BOUNDS.scale) && skew.every((by) => by <= TURN_BOUNDS.skew) ? out.join(" ") : null;
}
function translate(tokens, ctx) {
	if (isNone(tokens)) return "none";
	const own = between(sizes(tokens, ctx.spec), 1, 3);
	return own && (own.length < 3 || move(trim(tokens).slice(-1), ctx.spec, true) !== null) ? own.join(" ") : null;
}
function rotate(tokens) {
	if (isNone(tokens)) return "none";
	const words = wordsOf$2(tokens);
	const axis = words.find((word) => word.type === "ident")?.value.toLowerCase();
	const own = words.length === (axis === void 0 ? 1 : 2) ? angle(words.find((word) => word.type !== "ident"), TURN_BOUNDS.turn) : null;
	return own && (axis === void 0 || AXES.includes(axis)) ? `${axis === void 0 ? "" : `${axis} `}${own.text}` : null;
}
function scale(tokens) {
	if (isNone(tokens)) return "none";
	const words = wordsOf$2(tokens);
	return words.length <= 3 && words.every((word) => scaled(word) !== null) ? words.map((word) => word.value).join(" ") : null;
}
var BENDS = /* @__PURE__ */ new Set([
	"hue-rotate",
	"invert",
	"sepia"
]);
var BLENDS = /* @__PURE__ */ new Set([
	"multiply",
	"screen",
	"overlay",
	"darken",
	"lighten",
	"color-dodge",
	"color-burn",
	"hard-light",
	"soft-light",
	"difference",
	"exclusion",
	"hue",
	"saturation",
	"color",
	"luminosity",
	"plus-darker",
	"plus-lighter"
]);
var part$1 = (token) => token?.type === "number" ? token.number : token?.type === "percentage" ? token.number / 100 : null;
function bendsColours(name, tokens) {
	if (name === "mix-blend-mode") return tokens.some((token) => token.type === "ident" && BLENDS.has(token.value.toLowerCase()));
	if (name !== "filter" && name !== "backdrop-filter") return false;
	return tokens.some((token, at) => token.type === "function" && (BENDS.has(token.value.toLowerCase()) || token.value.toLowerCase() === "saturate" && (part$1(trim(argsOf(tokens, at)?.args ?? [])[0]) ?? 0) > FILTER_BOUNDS.saturate[1]));
}
function filter(tokens, ctx) {
	const parts = trim(tokens);
	if (isNone(parts)) return "none";
	const out = [];
	const often = /* @__PURE__ */ new Map();
	for (let at = 0; at < parts.length; at += 1) {
		const token = parts[at];
		if (token.type === "space") continue;
		const found = token.type === "function" ? argsOf(parts, at) : null;
		if (!found) return null;
		at = found.end;
		const name = token.value.toLowerCase();
		const args = trim(found.args);
		often.set(name, (often.get(name) ?? 0) + 1);
		if (often.get(name) > (name === "drop-shadow" ? FILTER_BOUNDS.shadows : 1)) return null;
		let own = null;
		if (name === "drop-shadow") own = isNone(args) ? null : shadow([args], {
			...ctx,
			spec: {
				...ctx.spec,
				shadow: "text"
			}
		});
		else if (name === "blur") own = between(sizes(args, { length: FILTER_BOUNDS.blur }), 1, 1)?.[0] ?? null;
		else if (name === "brightness" || name === "contrast" || name === "saturate" || name === "grayscale") {
			const by = args.length === 1 ? part$1(args[0]) : null;
			own = by !== null && within$1(by, FILTER_BOUNDS[name]) ? args[0].value : null;
		}
		if (own === null) return null;
		out.push(`${name}(${own})`);
	}
	return out.join(" ");
}
var SIDES = [
	"left",
	"right",
	"top",
	"bottom",
	"center"
];
var AS_FAR_AS = ["closest-side", "farthest-side"];
function parted(tokens, by) {
	const at = tokens.findIndex(by);
	return at < 0 ? [tokens, null] : [tokens.slice(0, at), tokens.slice(at + 1)];
}
function clip(tokens, ctx) {
	const parts = trim(tokens);
	if (isNone(parts)) return "none";
	const found = parts[0].type === "function" ? argsOf(parts, 0) : null;
	if (!found || found.end !== parts.length - 1) return null;
	const name = parts[0].value.toLowerCase();
	const args = trim(found.args);
	if (name === "var") return args.length === 1 && args[0].type === "ident" && Object.hasOwn(SHAPE_TOKENS, args[0].value) ? `var(${args[0].value})` : null;
	const bounds = ctx.spec;
	if (name === "polygon") {
		const groups = splitCommas(args);
		const rule = groups[0].length === 1 && ["evenodd", "nonzero"].find((word) => isWord$1(groups[0][0], word));
		const points = rule ? groups.slice(1) : groups;
		if (!within$1(points.length, SHAPE_POINTS)) return null;
		const own = points.map((point) => between(sizes(point, bounds), 2, 2)?.join(" ") ?? null);
		return own.includes(null) ? null : `polygon(${[...rule ? [rule] : [], ...own].join(",")})`;
	}
	if (name === "circle" || name === "ellipse") {
		const [size, place] = parted(args, (token) => isWord$1(token, "at"));
		const own = sizes(size, bounds, AS_FAR_AS);
		const from = place === null ? [] : between(sizes(place, bounds, SIDES), 1, 4);
		if (!own || !from || own.length > (name === "circle" ? 1 : 2) || name === "ellipse" && own.length === 1) return null;
		return `${name}(${[...own, ...place === null ? [] : ["at", ...from]].join(" ")})`;
	}
	if (name !== "inset") return null;
	const [size, corners] = parted(args, (token) => isWord$1(token, "round"));
	const own = between(sizes(size, bounds), 1, 4);
	const round = corners === null ? [] : parted(corners, (token) => token.type === "delim" && token.value === "/").map((half) => half === null ? null : between(sizes(half, bounds), 1, 4) ?? void 0);
	if (!own || round.includes(void 0)) return null;
	return `inset(${[...own, ...corners === null ? [] : ["round", round.filter((half) => half !== null).map((half) => half.join(" ")).join(" / ")]].join(" ")})`;
}
var READERS = {
	tracks: (tokens, ctx) => tracks(tokens, ctx)?.text ?? null,
	areas,
	lines,
	axes: settings,
	features: settings,
	transform,
	translate,
	rotate,
	scale,
	filter,
	clip
};
// src/theme/css/motion.ts
var ROUND_MS = 334;
var MOST$6 = 6;
var UNSAID_MS = 1e3;
var RUNNING_MS = 5e3;
var MOST_ROUNDS = Math.floor(RUNNING_MS / ROUND_MS);
var MOST_STEPS = 1e5;
var TIME_UNITS = {
	s: 1e3,
	ms: 1
};
var TURN = /^(transform:(none|rotatez?\([^()]*\)( rotatez?\([^()]*\))*)|rotate:(z )?[^ ]+)$/;
var onlyTurns = (stops) => [...stops.values()].every((css) => css.split(";").every((own) => own === "" || TURN.test(own)));
var unsaid = () => ({
	names: null,
	times: null,
	delays: null,
	jumps: null,
	rounds: null,
	ways: null,
	held: null
});
var POSITIONS = /* @__PURE__ */ new Map([
	["start", 0],
	["end", 0],
	["jump-start", 0],
	["jump-end", 0],
	["jump-none", -1],
	["jump-both", 1]
]);
function steps$1(args) {
	const [count, position, ...more] = splitCommas(args);
	const n = count?.length === 1 && count[0].type === "number" ? count[0].number : 0;
	const where = position === void 0 ? "end" : position.length === 1 && position[0].type === "ident" ? position[0].value.toLowerCase() : "";
	const beside = POSITIONS.get(where);
	if (more.length > 0 || beside === void 0 || !Number.isInteger(n) || n < 1 || n > MOST_STEPS || n + beside < 1) return null;
	return {
		text: `steps(${n}${position === void 0 ? "" : `,${where}`})`,
		jumps: n + beside
	};
}
var WORDS$2 = new Map([
	...[
		"linear",
		"ease",
		"ease-in",
		"ease-out",
		"ease-in-out",
		"step-start",
		"step-end"
	].map((word) => [word, "timing"]),
	["infinite", "rounds"],
	...[
		"normal",
		"reverse",
		"alternate",
		"alternate-reverse"
	].map((word) => [word, "direction"]),
	...[
		"forwards",
		"backwards",
		"both"
	].map((word) => [word, "fill"]),
	["running", "held"],
	["paused", "held"]
]);
var often = (sort) => sort === "time" ? 2 : 1;
function one(tokens) {
	const own = {
		name: null,
		ms: 0,
		delay: 0,
		jumps: 0,
		rounds: 1,
		way: "normal",
		held: false,
		count: /* @__PURE__ */ new Map()
	};
	const add = (sort) => {
		own.count.set(sort, (own.count.get(sort) ?? 0) + 1);
		return own.count.get(sort);
	};
	let none = 0;
	for (let at = 0; at < tokens.length; at += 1) {
		const token = tokens[at];
		const word = token.value.toLowerCase();
		if (token.type === "space") continue;
		if (token.type === "number") {
			add("rounds");
			own.rounds = token.number;
			continue;
		}
		if (token.type === "dimension") {
			own[add("time") === 1 ? "ms" : "delay"] = token.number * (unitOf(TIME_UNITS, token.unit) ?? 0);
			continue;
		}
		if (token.type === "function") {
			const found = argsOf(tokens, at);
			add("timing");
			own.jumps = (found && steps$1(found.args)?.jumps) ?? 0;
			at = found?.end ?? tokens.length;
			continue;
		}
		if (word === "none") {
			none += 1;
			continue;
		}
		const sort = WORDS$2.get(word) ?? "name";
		add(sort);
		if (sort === "name") own.name = word;
		else if (word.startsWith("step-")) own.jumps = 1;
		else if (sort === "rounds") own.rounds = Infinity;
		else if (sort === "direction") own.way = word;
		else if (word === "paused") own.held = true;
	}
	const room = (own.count.has("name") ? 0 : 1) + (own.count.has("fill") ? 0 : 1);
	return own.count.size + none > 0 && none <= room && [...own.count].every(([sort, count]) => count <= often(sort)) ? own : null;
}
var LONGHANDS = {
	"animation-name": ["name", (own, speed) => (speed.names ??= []).push(own.name ?? "none")],
	"animation-duration": ["time", (own, speed) => (speed.times ??= []).push(own.ms)],
	"animation-timing-function": ["timing", (own, speed) => (speed.jumps ??= []).push(own.jumps)],
	"animation-iteration-count": ["rounds", (own, speed) => (speed.rounds ??= []).push(own.rounds)],
	"animation-play-state": ["held", (own, speed) => (speed.held ??= []).push(own.held)],
	"animation-delay": ["time", (own, speed) => (speed.delays ??= []).push(own.delay)],
	"animation-direction": ["direction", (own, speed) => (speed.ways ??= []).push(own.way)],
	"animation-fill-mode": ["fill", () => {}]
};
function speedAfter(before, name, tokens) {
	const longhand = LONGHANDS[name];
	const own = unsaid();
	for (const each of splitCommas(tokens).map(one)) {
		if (each === null || longhand && [...each.count].some(([sort, count]) => sort !== longhand[0] || count > 1)) return null;
		if (name === "animation-delay") each.delay = each.ms;
		for (const [, write] of longhand ? [longhand] : Object.values(LONGHANDS)) write(each, own);
	}
	return {
		...before,
		...Object.fromEntries(Object.entries(own).filter(([, list]) => list !== null))
	};
}
var largest = (list) => list === null ? null : Math.max(...list);
var shortest = (list) => largest(list) ? Math.min(...list.filter((ms) => ms > 0)) : largest(list);
var both$1 = (a, b) => a && b ? [...a, ...b] : a ?? b;
var ends = (list, least = Math.min(...list ?? [])) => list && [least, largest(list)];
var different = (list) => list && [...new Set(list)];
var isHeld = ({ held }, at) => held !== null && held[at % held.length];
var listsOf = (own) => own.lists ?? (own.names ? [own.names.filter((_, at) => !isHeld(own, at))] : []);
function together$2(one, other) {
	const times = both$1(one.times, other.times);
	const jumps = largest(both$1(one.jumps, other.jumps));
	const rounds = largest(both$1(one.rounds, other.rounds));
	return {
		names: null,
		times: ends(times, shortest(times) ?? 0),
		delays: ends(both$1(one.delays, other.delays)),
		jumps: jumps === null ? null : [jumps],
		rounds: rounds === null ? null : [rounds],
		ways: different(both$1(one.ways, other.ways)),
		held: null,
		lists: [...new Map([...listsOf(one), ...listsOf(other)].map((list) => [list.join(" "), list])).values()]
	};
}
var inOrder = (moments) => [...moments].sort(([a], [b]) => a - b);
function momentsOf$1({ stops }, jumps, length) {
	const all = new Map([
		[0, ""],
		[1, ""],
		...stops
	]);
	const order = [...all.keys()].sort((a, b) => a - b);
	const pairs = order.slice(1).map((to, at) => [order[at], to]).filter(([from, to]) => all.get(from) !== all.get(to));
	const each = Math.max(jumps, 1);
	if (pairs.length * each > 360) return null;
	const parts = length === 2 ? [...pairs, ...pairs.map(([from, to]) => [2 - to, 2 - from])] : pairs;
	const moments = new Map(parts.flatMap(([from, to]) => Array.from({ length: each }, (_, at) => [from + (to - from) * (at + 1) / each, jumps > 0 ? 2 : 1])));
	if (length === 1 && jumps === 0 && all.get(0) !== all.get(1)) moments.set(1, (moments.get(1) ?? 0) + 1);
	return inOrder(moments);
}
function busiest(moments, ms, rounds, length) {
	const count = moments.length;
	const when = (at) => (moments[at % count][0] + length * Math.floor(at / count)) * ms;
	let [most, now, whole, to] = [
		0,
		0,
		0,
		0
	];
	for (let from = 0; from < count; from += 1) {
		for (; when(to) - when(from) < 999.999999; to += 1) now += moments[to % count][1];
		most = Math.max(most, now);
		now -= moments[from][1];
		whole += moments[from][1];
	}
	return count === 0 ? 0 : Math.min(most, whole * Math.ceil(rounds / length));
}
var UNKNOWN = {
	stops: /* @__PURE__ */ new Map([
		[0, "a"],
		[.5, "b"],
		[1, "a"]
	]),
	plain: true,
	inside: false,
	filters: false,
	glass: false,
	turns: false
};
var lengthOf = ({ way, rounds }) => way.startsWith("alternate") && rounds > 1 ? 2 : 1;
function speeds(keyframes) {
	const known = /* @__PURE__ */ new Map();
	const momentsIn = (own) => {
		const key = `${own.jumps} ${lengthOf(own)} ${own.name ?? ""}`;
		if (!known.has(key)) known.set(key, momentsOf$1((own.name === null ? void 0 : keyframes.get(own.name)) ?? UNKNOWN, own.jumps, lengthOf(own)));
		return known.get(key);
	};
	const counted = /* @__PURE__ */ new Map();
	const alone = (own) => {
		const key = `${own.ms} ${own.rounds} ${own.jumps} ${lengthOf(own)} ${own.name ?? ""}`;
		if (!counted.has(key)) {
			const moments = own.ms < ROUND_MS ? null : momentsIn(own);
			counted.set(key, moments ? busiest(moments, own.ms, own.rounds, lengthOf(own)) : Infinity);
		}
		return counted.get(key);
	};
	const inStep = (motions) => {
		const groups = /* @__PURE__ */ new Map();
		for (const own of motions) {
			const length = lengthOf(own);
			const key = `${own.ms} ${own.delay} ${own.way} ${length}`;
			const group = groups.get(key) ?? {
				ms: own.ms,
				rounds: 0,
				length,
				moments: /* @__PURE__ */ new Map()
			};
			groups.set(key, group);
			group.rounds = Math.max(group.rounds, own.rounds);
			for (const [at, much] of momentsIn(own)) group.moments.set(at, Math.max(much, group.moments.get(at) ?? 0));
		}
		return [...groups.values()].reduce((sum, { ms, rounds, length, moments }) => sum + busiest(inOrder(moments), ms, rounds, length), 0);
	};
	return {
		flashes(own, around = unsaid()) {
			const ms = shortest(own.times ?? around.times) ?? UNSAID_MS;
			const jumps = largest(own.jumps ?? around.jumps) ?? 0;
			const rounds = largest(own.rounds ?? around.rounds) ?? (own.names ? 1 : Infinity);
			const ways = own.ways ?? around.ways ?? ["normal"];
			const of = (list, at, worst) => list && own.names ? list[at % list.length] : worst;
			const certain = (mine, others) => own.names !== null && mine !== null || new Set(mine ?? others).size <= 1;
			const alike = certain(own.times, around.times) && certain(own.delays, around.delays) && certain(own.ways, around.ways);
			const beginTogether = (names) => listsOf(around).every((list) => new Set(names.map((name) => name !== null && list.includes(name))).size <= 1);
			const tooMuch = (names) => {
				const each = names.map((name, at) => ({
					name,
					ms: of(own.times, at, ms),
					delay: of(own.delays, at, 0),
					jumps: of(own.jumps, at, jumps),
					rounds: of(own.rounds, at, rounds),
					way: of(own.ways, at, ways[0]),
					held: own.names !== null && isHeld(own, at)
				})).filter((motion) => motion.name !== "none" && motion.ms > 0 && motion.rounds > 0).map((motion) => ({
					motion,
					much: own.names && own.ways ? alone(motion) : Math.max(...ways.map((way) => alone({
						...motion,
						way
					})))
				}));
				if (each.some(({ much }) => much > MOST$6)) return true;
				const seen = each.filter(({ motion: { name, held } }) => !held && (name === null || !keyframes.get(name)?.turns));
				if (seen.reduce((sum, { much }) => sum + much, 0) <= MOST$6) return false;
				return !alike || !beginTogether(seen.map(({ motion }) => motion.name)) || inStep(seen.map(({ motion }) => motion)) > MOST$6;
			};
			return own.names ? tooMuch(own.names) : tooMuch([null]) || listsOf(around).some(tooMuch);
		},
		keepsOn(own, around = unsaid()) {
			const rounds = own.rounds ?? [1];
			const long = (ms, at) => ms * rounds[at % rounds.length] > RUNNING_MS;
			return rounds.some((many) => many > MOST_ROUNDS) || (own.times ?? around.times ?? []).some(long) || (own.names ?? []).some((name) => keyframes.get(name)?.filters);
		}
	};
}
function playState(own, ends = false) {
	const { rounds, held } = own;
	const few = (at) => ends && rounds !== null && rounds[at % rounds.length] <= MOST_ROUNDS;
	const states = Array.from({ length: Math.max(held?.length ?? 1, rounds?.length ?? 1) }, (_, at) => isHeld(own, at) ? "paused" : few(at) ? "running" : "var(--own-play,running)");
	return `animation-play-state:${states.every((state) => state === states[0]) ? states[0] : states.join(",")}`;
}
// src/theme/css/sanitize.ts
var NAMED_ASSETS = {
	picture: (name) => `asset:${name}`,
	letter: ownFamily
};
var HOST = "mh-app";
var MAX_RULES = 400;
var MAX_VALUE = 400;
var MAX_PICTURE = 32768;
var MAX_DETAIL = 60;
var PSEUDO_CLASSES = /* @__PURE__ */ new Set([
	"hover",
	"active",
	"focus-visible"
]);
var PSEUDO_ELEMENTS = /* @__PURE__ */ new Set(["before", "after"]);
var MEDIA_WORDS = /* @__PURE__ */ new Set([
	"and",
	"not",
	"only",
	"screen",
	"all",
	"prefers-color-scheme",
	"light",
	"dark",
	"min-width",
	"max-width",
	"width",
	"min-height",
	"max-height",
	"height",
	"orientation",
	"portrait",
	"landscape",
	"prefers-contrast",
	"more",
	"less",
	"no-preference",
	"hover",
	"none",
	"pointer",
	"fine",
	"coarse"
]);
var MAX_TIME_MS = 6e4;
var FILE$1 = /url\("asset:([a-z0-9-]+)"\)/g;
var ADDRESS$2 = /^(?:blob:|https?:\/\/)[\w:/.?=&%~[\]-]+$/;
var closer = {
	"{": "}",
	"(": ")",
	"[": "]",
	function: ")"
};
function blockFrom(tokens, start) {
	const stack = ["}"];
	let at = start;
	while (at < tokens.length) {
		const token = tokens[at];
		const close = closer[token.type];
		if (close) stack.push(close);
		else if (token.type === stack.at(-1)) {
			stack.pop();
			if (stack.length === 0) return {
				inside: tokens.slice(start, at),
				end: at + 1
			};
		}
		at += 1;
	}
	return {
		inside: tokens.slice(start),
		end: at
	};
}
function rulesOf$1(tokens, messages) {
	const rules = [];
	let at = 0;
	while (at < tokens.length) {
		const token = tokens[at];
		if (token.type === "space" || token.type === "semicolon") {
			at += 1;
			continue;
		}
		if (token.type === "}") {
			messages.push({
				line: token.line,
				kind: "syntax",
				detail: "}"
			});
			at += 1;
			continue;
		}
		const kind = token.type === "at" ? "at" : "qualified";
		const prelude = [];
		let block = null;
		if (kind === "at") at += 1;
		const stack = [];
		while (at < tokens.length) {
			const t = tokens[at];
			if (stack.length === 0 && t.type === "{") {
				const { inside, end } = blockFrom(tokens, at + 1);
				block = inside;
				at = end;
				break;
			}
			if (stack.length === 0 && t.type === "semicolon" && kind === "at") {
				at += 1;
				break;
			}
			const close = closer[t.type];
			if (close) stack.push(close);
			else if (t.type === stack.at(-1)) stack.pop();
			prelude.push(t);
			at += 1;
		}
		rules.push({
			kind,
			name: kind === "at" ? token.value.toLowerCase() : "",
			prelude,
			block,
			line: token.line
		});
	}
	return rules;
}
var TEXT_ONLY = /* @__PURE__ */ new Set(["font-size"]);
var ROOM = /^(padding|gap|row-gap|column-gap|border|border-(top|right|bottom|left)|border-width|border-style|border-(top|right|bottom|left)-(width|style))$/;
var specIn = (list, name) => Object.hasOwn(list, name) ? list[name] : void 0;
var onlyAsValue = (kind, text) => kind.kind === "letter" && assetName(text.trim()) !== null || hasPoints(text);
var isLetter = ({ type, value: text }) => type === "string" && assetName(text) !== null;
var insideName = (prefix, name) => `${prefix}_${name}`;
function value(tokens, ctx) {
	const { spec } = ctx;
	const parts = trim(tokens);
	if (parts.length === 0) return null;
	if (spec.reader) {
		const own = READERS[spec.reader](parts, ctx);
		return own !== null && own.length <= (spec.maxLength ?? MAX_VALUE) ? own : null;
	}
	if (spec.shadow) return shadow(splitCommas(parts), ctx);
	if (spec.pieces.includes("empty-string")) return parts.length === 1 && parts[0].type === "string" && parts[0].value === "" ? "\"\"" : null;
	const out = [];
	let at = 0;
	let times = 0;
	while (at < parts.length) {
		const token = parts[at];
		const has = (piece) => spec.pieces.includes(piece);
		const reached = spec.box ? reckoned(parts, at, spec) : null;
		if (reached) {
			out.push(reached.text);
			at = reached.end + 1;
			continue;
		}
		switch (token.type) {
			case "space":
				out.push(" ");
				at += 1;
				continue;
			case "comma":
				if (!spec.list) return null;
				out.push(",");
				times = 0;
				at += 1;
				continue;
			case "delim":
				if (!spec.slash || token.value !== "/") return null;
				out.push(" / ");
				at += 1;
				continue;
			case "hash": {
				const own = has("colour") ? colour$1([token], ctx) : null;
				if (own === null) return null;
				out.push(own);
				at += 1;
				continue;
			}
			case "ident": {
				const lower = token.value.toLowerCase();
				const letters = has("family") ? family(token, ctx) : null;
				if (spec.keywords?.includes(lower)) out.push(lower);
				else if (has("colour") && NAMED_COLOURS.has(lower)) out.push(colour$1([token], ctx));
				else if (letters !== null) out.push(letters);
				else if (spec.animation && spec.inside && ctx.insideKeyframes?.has(lower)) out.push(insideName(ctx.prefix, lower));
				else if (spec.animation && ctx.keyframes.has(lower)) out.push(`${ctx.prefix}-${lower}`);
				else if (spec.transition && (spec.inside ? MOVING_INSIDE : MOVING).includes(lower)) out.push(lower);
				else return null;
				at += 1;
				continue;
			}
			case "string": {
				const letters = has("family") ? family(token, ctx) : null;
				if (letters === null) return null;
				out.push(letters, ctx.letter && isLetter(token) && at === parts.length - 1 ? ",var(--font-family)" : "");
				at += 1;
				continue;
			}
			case "number": {
				const n = token.number;
				if (spec.integer && !Number.isInteger(n)) return null;
				if (has("number") && spec.number && n >= spec.number[0] && n <= spec.number[1]) out.push(token.value);
				else if (n === 0 && has("length") && spec.length && spec.length[0] <= 0 && spec.length[1] >= 0) out.push("0");
				else return null;
				at += 1;
				continue;
			}
			case "percentage": {
				const n = token.number;
				if (!has("percentage") || !spec.percentage || n < spec.percentage[0] || n > spec.percentage[1]) return null;
				out.push(token.value);
				at += 1;
				continue;
			}
			case "dimension": {
				const unit = token.unit ?? "";
				if (has("time") && unitOf(TIME_UNITS, unit) !== void 0) {
					const ms = token.number * unitOf(TIME_UNITS, unit);
					if (ms < 0 || ms > (spec.maxTime ?? MAX_TIME_MS)) return null;
					times += 1;
					if (spec.oneTime && times > 1) return null;
					out.push(token.value.toLowerCase());
				} else if (spec.em) {
					if (unit !== "em" && unit !== "rem" || token.number < spec.em[0] || token.number > spec.em[1]) return null;
					out.push(token.value.toLowerCase());
				} else {
					const own = has("length") ? length$1(token, spec.length) : null;
					if (own === null) return null;
					out.push(own);
				}
				at += 1;
				continue;
			}
			case "url":
			case "function": {
				if (has("picture") && ctx.picture) {
					const found = picture(token, parts, at, ctx.files);
					if (found) {
						out.push(found.text);
						at = found.end + 1;
						continue;
					}
				}
				if (token.type === "url") return null;
				const name = token.value.toLowerCase();
				const found = argsOf(parts, at);
				if (!found) return null;
				let own = null;
				if (has("gradient") && GRADIENTS$1.has(name)) {
					const inside = gradient$1(found.args, ctx);
					own = inside === null ? null : `${name}(${inside})`;
				} else if (spec.steps && name === "steps") own = steps$1(found.args)?.text ?? null;
				else if (has("colour")) own = colour$1(parts.slice(at, found.end + 1), ctx);
				if (own === null) return null;
				out.push(own);
				at = found.end + 1;
				continue;
			}
			default: return null;
		}
	}
	const text = join(out);
	return text.length <= (text.includes("url(") ? MAX_PICTURE : spec.maxLength ?? MAX_VALUE) ? text : null;
}
var allTyped = (tokens) => tokens.map((token) => {
	switch (token.type) {
		case "function": return `${token.value}(`;
		case "hash": return `#${token.value}`;
		case "at": return `@${token.value}`;
		case "string": return `"${token.value}"`;
		case "url": return `url(${token.value})`;
		default: return token.value;
	}
}).join("").trim();
var asTyped = (tokens) => allTyped(tokens).slice(0, MAX_DETAIL);
var PLAIN = {
	side: "plain",
	inner: null,
	innerPicture: false,
	onTile: false,
	placeOnly: false,
	needsFree: false
};
var NOTHING = Object.freeze({});
var NAMED$1 = ["tile-name", "tile-state"];
function reading$1(part, states, pseudo) {
	const place = placeOf$1(part);
	if (place === null) return BOX_PARTS.includes(part) ? {
		...PLAIN,
		side: "box"
	} : PLAIN;
	const needsFree = onlyFree(part) || states.some((name) => KIND_STATES.includes(name));
	const onTile = place === "tile";
	if (CONTROL_PARTS.includes(part)) return {
		side: "control",
		inner: pseudo === "" ? PLACE : NOTHING,
		innerPicture: false,
		onTile,
		placeOnly: onlyFree(part),
		needsFree
	};
	if (pseudo.includes("::")) return {
		side: "inside",
		inner: INSIDE$1,
		innerPicture: true,
		onTile,
		placeOnly: false,
		needsFree
	};
	const backdrop = part.endsWith("-backdrop");
	if (OUTER_PARTS.includes(part)) return {
		side: "outer",
		inner: backdrop ? OUTER_BACKDROP : OUTER,
		innerPicture: backdrop,
		onTile,
		placeOnly: false,
		needsFree
	};
	return {
		side: "inside",
		inner: NAMED$1.includes(part) ? INSIDE_NAMED : INSIDE$1,
		innerPicture: backdrop || part === "tile-icon",
		onTile,
		placeOnly: false,
		needsFree
	};
}
var holdsOthers = (part) => HOLDING_PARTS.includes(part);
function scopedSelector(names, pseudo, scope, typed) {
	const parts = names.length === 1 && SAFE_IDENT.test(names[0]) ? scope.get(names[0]) : void 0;
	if (!parts) return "selector";
	const text = `[part~="${names[0]}"]${pseudo}`;
	const behind = /::.*/.exec(pseudo)?.[0] ?? "";
	return {
		text,
		on: parts.map((part) => `${part}${behind}`),
		freeText: text,
		rest: false,
		picture: false,
		container: behind === "" && [names[0], ...parts].some(holdsOthers),
		holdsTiles: false,
		...reading$1(parts[0], [], pseudo),
		place: "tile",
		kinds: [],
		only: [],
		typed
	};
}
function selector(tokens, version, scope) {
	const raw = trim(tokens);
	if (version >= 2 && raw.some((token) => token.type === "[")) return "never-inside";
	let at = 0;
	const take = (type, value) => {
		const token = raw[at];
		if (!token || token.type !== type || value !== void 0 && token.value.toLowerCase() !== value) return null;
		at += 1;
		return token;
	};
	if (!take("colon") || !take("colon") || !take("function", "part")) return "selector";
	const names = [];
	while (at < raw.length && raw[at].type !== ")") {
		const token = raw[at];
		if (token.type === "ident") names.push(token.value.toLowerCase());
		else if (token.type !== "space") return "selector";
		at += 1;
	}
	if (!take(")")) return "selector";
	let pseudo = "";
	if (raw[at]?.type === "colon" && raw[at + 1]?.type === "ident") {
		const name = raw[at + 1].value.toLowerCase();
		if (!PSEUDO_CLASSES.has(name)) return "selector";
		pseudo += `:${name}`;
		at += 2;
	}
	if (raw[at]?.type === "colon" && raw[at + 1]?.type === "colon" && raw[at + 2]?.type === "ident") {
		const name = raw[at + 2].value.toLowerCase();
		if (!PSEUDO_ELEMENTS.has(name)) return "selector";
		pseudo += `::${name}`;
		at += 3;
	}
	if (at !== raw.length) return "selector";
	if (version >= 2 && names.includes("free")) return "reserved";
	if (scope) return scopedSelector(names, pseudo, scope, raw);
	if (names.length === 0 || !names.every((name) => isPart(name, version) || isState(name, version))) return "selector";
	const own = names.filter((name) => isPart(name, version));
	if (own.length !== 1) return "selector";
	const part = own[0];
	const place = version >= 2 ? placeOf$1(part) : null;
	const decoration = pseudo.includes("::");
	const container = CONTAINER_PARTS.includes(part);
	if (container && decoration) return version >= 2 && BOX_PARTS.includes(part) ? "inside-only" : "selector";
	const states = names.filter((name) => name !== part);
	return {
		text: `${HOST}::part(${names.join(" ")})${pseudo}`,
		on: [`${part}${/::.*/.exec(pseudo)?.[0] ?? ""}`],
		freeText: `${HOST}::part(${[...names, FREE_STATE].join(" ")})${pseudo}`,
		rest: isRestPart(part),
		picture: PICTURE_PARTS.includes(part),
		container: container || !decoration && holdsOthers(part),
		holdsTiles: container && part !== "tile" && part !== "list",
		...version >= 2 ? reading$1(part, states, pseudo) : PLAIN,
		place,
		kinds: states.filter((name) => KIND_STATES.includes(name)),
		only: kindsFor(part),
		typed: raw
	};
}
function bySheet(selectors) {
	return [false, true].map((rest) => selectors.filter((own) => own.rest === rest)).filter((chosen) => chosen.length > 0).map((chosen) => ({
		...PLAIN,
		selectors: chosen,
		rest: chosen[0].rest,
		picture: chosen.every((own) => own.picture),
		container: chosen.some((own) => own.container),
		holdsTiles: chosen.some((own) => own.holdsTiles)
	}));
}
var READ_ALIKE = [
	"rest",
	"picture",
	"container",
	"holdsTiles",
	"side",
	"inner",
	"innerPicture",
	"placeOnly",
	"needsFree"
];
var namesFile = (block) => block.some(({ type, value: text }) => (type === "string" || type === "url") && assetName(text) !== null);
function byReading(selectors, block) {
	const alike = namesFile(block) ? [...READ_ALIKE, "onTile"] : READ_ALIKE;
	const groups = [];
	for (const own of selectors) {
		const group = groups.find((other) => alike.every((key) => other[key] === own[key]));
		if (group) group.selectors.push(own);
		else groups.push({
			...own,
			selectors: [own]
		});
	}
	return groups;
}
var HOLD = "animation-play-state";
var PACES = [
	"animation",
	"animation-duration",
	"animation-timing-function"
];
var isAnimation = (name) => name.startsWith("animation");
var declared = ({ name, text }) => `${name === "backdrop-filter" ? `${GLASS_BEFORE}:${text};` : ""}${name}:${text}`;
var isFilter = ({ name }) => name === "filter" || name === "backdrop-filter";
var isGlass = ({ name, text }) => name === "backdrop-filter" && text !== "none";
function neverInside(name, tokens, ctx) {
	if (name === "position") return tokens.some((token) => token.type === "ident" && ["fixed", "sticky"].includes(token.value.toLowerCase()));
	if (name === "content") return value(tokens, {
		...ctx,
		spec: WIDE["content"]
	}) === null;
	return !specIn(WIDE, name) && !specIn(INSIDE$1, name);
}
function refusal(name, tokens, ctx, reading) {
	if (bendsColours(name, tokens)) return "colour-filter";
	if (neverInside(name, tokens, ctx)) return "never-inside";
	const inside = specIn(INSIDE$1, name);
	const works = inside !== void 0 && (!specIn(WIDE, name) || value(tokens, {
		...ctx,
		spec: inside,
		picture: true
	}) !== null);
	if (reading.side === "control") return reading.placeOnly || works ? "control" : "value";
	if (reading.side === "inside") return ctx.container && TEXT_ONLY.has(name) ? "never" : "value";
	if (specIn(reading.inner ?? NOTHING, name)) return "value";
	if (ctx.holdsTiles && ROOM.test(name)) return "never";
	if (works) return reading.side === "outer" ? "outer" : "inside-only";
	return "value";
}
var letterOf = (name, tokens, ctx) => name === "font-family" ? tokens.find((token) => isLetter(token) && family(token, ctx) === null)?.value : void 0;
var undoes = (later, earlier) => later === earlier || later === "background" && earlier === "background-image";
function declarations(block, list, base, reading, messages, only) {
	const ctx = {
		...base,
		picture: reading.picture,
		container: reading.container,
		holdsTiles: reading.holdsTiles
	};
	const later = base.insideKeyframes !== null;
	const written = {
		normal: [],
		free: [],
		moves: []
	};
	const placed = (text, line, cuts = false) => {
		const gone = /* @__PURE__ */ new Set();
		const out = text.replace(FILE$1, (all, file) => {
			const address = base.address(file, reading.onTile ? "small" : "whole", cuts);
			if (address === null) gone.add(file);
			return address === null ? all : `url("${address}")`;
		});
		for (const file of gone) messages.push({
			line,
			kind: "asset",
			detail: `asset:${file}`
		});
		return gone.size > 0 ? null : out;
	};
	const pieces = [[]];
	let depth = 0;
	for (const token of block) {
		if (token.type === "{" || token.type === "(" || token.type === "function" || token.type === "[") depth += 1;
		else if (token.type === "}" || token.type === ")" || token.type === "]") depth -= 1;
		if (token.type === "semicolon" && depth === 0) pieces.push([]);
		else pieces.at(-1).push(token);
	}
	for (const raw of pieces) {
		const tokens = trim(raw);
		if (tokens.length === 0) continue;
		const line = tokens[0].line;
		if (tokens[0].type !== "ident" || trim(tokens.slice(1))[0]?.type !== "colon") {
			messages.push({
				line,
				kind: "syntax",
				detail: tokens[0].value
			});
			continue;
		}
		const typed = tokens[0].value.toLowerCase();
		const name = typed === "-webkit-backdrop-filter" && reading.side !== "plain" ? GLASS : typed;
		let rest = trim(trim(tokens.slice(1)).slice(1));
		if (later) rest = apart$1(rest);
		const bang = rest.findIndex((token) => token.type === "delim" && token.value === "!");
		if (bang >= 0) {
			const after = trim(rest.slice(bang + 1));
			if (after.length === 1 && after[0].type === "ident" && after[0].value.toLowerCase() === "important") {
				messages.push({
					line,
					kind: "important",
					detail: name
				});
				rest = trim(rest.slice(0, bang));
			}
		}
		if (rest.some((token) => token.type === "{" || token.type === "}")) {
			messages.push({
				line,
				kind: "syntax",
				detail: name
			});
			continue;
		}
		if (name.startsWith("--") && reading.placeOnly) {
			messages.push({
				line,
				kind: "control",
				detail: name
			});
			continue;
		}
		if (name.startsWith("--")) {
			const entry = SAFE_IDENT.test(name.slice(2)) ? entryOf(name.slice(2)) : void 0;
			const text = rest.map((token) => token.type === "hash" ? `#${token.value}` : token.type === "space" ? " " : token.type === "function" ? `${token.value}(` : token.type === "comma" ? "," : token.value).join("");
			const own = entry && entry.kind.kind !== "fixed" && !only && !onlyAsValue(entry.kind, text) ? checkValue(entry.kind, text) : null;
			if (list === NARROW && (own !== null || !later)) messages.push({
				line,
				kind: "not-allowed",
				detail: name
			});
			else if (own === null) messages.push({
				line,
				kind: entry && entry.kind.kind !== "fixed" ? "value" : "never",
				detail: name
			});
			else written.normal.push({
				name,
				text: own,
				typed: tokens
			});
			continue;
		}
		if (only && !only.includes(name)) {
			messages.push({
				line,
				kind: "never",
				detail: name
			});
			continue;
		}
		if (base.still && isAnimation(name)) continue;
		const letters = ctx.container && TEXT_ONLY.has(name);
		const held = letters || reading.placeOnly || ctx.holdsTiles && ROOM.test(name) || only !== void 0 && !MOVING.includes(name);
		const moves = isAnimation(name) || name.startsWith("transition");
		const whole = `${typed}: ${asTyped(rest)}`.slice(0, MAX_DETAIL);
		const by = (spec, onPicture = ctx.picture) => spec ? value(rest, {
			...ctx,
			spec,
			picture: onPicture
		}) : null;
		const spec = held ? void 0 : specIn(list, name);
		const own = by(spec);
		const innerSpec = letters ? void 0 : specIn(reading.inner ?? NOTHING, name);
		if (moves && !held && list === WIDE && later && specIn(INSIDE$1, name)) {
			const inner = by(innerSpec);
			const anywhere = inner ?? by(specIn(INSIDE$1, name));
			if (anywhere === null || isAnimation(name) && speedAfter(unsaid(), name, rest) === null) {
				messages.push({
					line,
					kind: "value",
					detail: name
				});
				continue;
			}
			if (own !== null || inner !== null) written.moves.push({
				name,
				tokens: rest,
				text: own,
				inside: inner === own ? null : inner,
				line,
				detail: whole,
				typed: tokens
			});
			if (inner === null && anywhere !== own) messages.push({
				line,
				kind: reading.side === "outer" || reading.side === "control" ? reading.side : "inside-only",
				detail: name
			});
			continue;
		}
		const waits = list === NARROW && reading.needsFree;
		if (own !== null && !waits) {
			const text = placed(own, line, spec?.cuts);
			if (text === null) continue;
			written.free = written.free.filter((earlier) => !undoes(name, earlier.name));
			if (moves) written.moves.push({
				name,
				tokens: rest,
				text,
				inside: null,
				line,
				detail: whole,
				typed: tokens
			});
			else written.normal.push({
				name,
				text,
				typed: tokens
			});
			continue;
		}
		const letter = spec && base.files ? letterOf(name, rest, base) : void 0;
		if (letter !== void 0) {
			messages.push({
				line,
				kind: "asset-font",
				detail: letter
			});
			continue;
		}
		if (reading.side === "plain") {
			const allowed = later && held ? void 0 : specIn(WIDE, name);
			const waiting = !later || by(allowed) !== null;
			messages.push({
				line,
				kind: spec ? "value" : !allowed ? "never" : waiting ? "not-allowed" : "value",
				detail: name
			});
			continue;
		}
		const inner = by(innerSpec, reading.innerPicture || innerSpec?.cuts);
		if (inner !== null && list === WIDE) {
			const text = placed(inner, line, innerSpec?.cuts);
			if (text !== null) written.free = [...written.free.filter((earlier) => !undoes(name, earlier.name)), {
				name,
				text,
				typed: tokens
			}];
			continue;
		}
		const kind = inner !== null || by(held ? void 0 : specIn(WIDE, name)) !== null ? "not-allowed" : refusal(name, rest, ctx, reading);
		messages.push({
			line,
			kind,
			detail: kind === "never-inside" || kind === "colour-filter" ? whole : typed
		});
	}
	return written;
}
function media(prelude) {
	const out = [];
	for (const token of trim(prelude)) if (token.type === "space") out.push(" ");
	else if (token.type === "(" || token.type === ")" || token.type === "colon" || token.type === "comma") out.push(token.type === "colon" ? ":" : token.type === "comma" ? "," : token.type);
	else if (token.type === "ident" && MEDIA_WORDS.has(token.value.toLowerCase())) out.push(token.value.toLowerCase());
	else if (token.type === "dimension" && unitOf(LENGTH_UNITS, token.unit) !== void 0 && token.number >= 0 && token.number <= 1e4) out.push(token.value.toLowerCase());
	else if (token.type === "number" && token.number >= 0 && token.number <= 1e4) out.push(token.value);
	else return null;
	const text = out.join("").replace(/ ?: ?/g, ":").replace(/\( /g, "(").replace(/ \)/g, ")").replace(/ {2,}/g, " ").trim();
	return text.length > 0 ? text : null;
}
function freePlaces(selectors) {
	const places = /* @__PURE__ */ new Set();
	const kinds = /* @__PURE__ */ new Set();
	for (const { place, kinds: named, only } of selectors) {
		if (place === null || named.length > 1) continue;
		if (place !== "tile" || named.length === 0 && only === null) places.add(place);
		else for (const kind of only ?? named) if (named.length === 0 || named[0] === kind) kinds.add(kind);
	}
	if (places.size === 0 && kinds.size === 0) return NOTHING_FREE;
	return {
		tile: places.has("tile") ? "all" : KIND_STATES.filter((name) => kinds.has(name)).map((name) => name.slice(5)),
		section: places.has("section"),
		hero: places.has("hero"),
		page: places.has("page"),
		rest: places.has("rest"),
		popup: places.has("popup")
	};
}
function sheetOf(pieces, sheet, rest) {
	const own = pieces.filter((piece) => piece.sheet === sheet && piece.rest === rest);
	if (own.every((piece) => piece.keyframes)) return "";
	const groups = [];
	for (const piece of own) if (piece.within !== null && groups.at(-1)?.[0]?.within === piece.within) groups.at(-1).push(piece);
	else groups.push([piece]);
	return groups.map((group) => {
		const css = group.map((piece) => piece.css).join("");
		return group[0].within ? `${group[0].within.condition}{${css}}` : css;
	}).join("\n");
}
var FRAMES = {
	rest: false,
	picture: false,
	container: false,
	holdsTiles: false,
	...PLAIN
};
var FRAMES_INSIDE = {
	...FRAMES,
	side: "inside",
	inner: INSIDE_NAMED,
	onTile: true
};
function keyframesOf(rule, base, messages) {
	const name = trim(rule.prelude);
	if (name.length !== 1 || name[0].type !== "ident" || !SAFE_IDENT.test(name[0].value)) {
		messages.push({
			line: rule.line,
			kind: "at-rule",
			detail: "@keyframes"
		});
		return null;
	}
	const colours = [];
	const all = [];
	const stops = /* @__PURE__ */ new Map();
	const normal = [];
	const free = [];
	for (const frame of rulesOf$1(rule.block, messages)) {
		const places = splitCommas(frame.prelude).map((stop) => {
			const token = stop.length === 1 ? stop[0] : null;
			if (token?.type === "ident" && ["from", "to"].includes(token.value.toLowerCase())) return {
				text: token.value.toLowerCase(),
				at: token.value.toLowerCase() === "from" ? 0 : 1
			};
			if (token?.type === "percentage" && token.number >= 0 && token.number <= 100) return {
				text: token.value,
				at: token.number / 100
			};
			return null;
		});
		if (frame.kind !== "qualified" || frame.block === null || places.includes(null)) {
			messages.push({
				line: frame.line,
				kind: "syntax",
				detail: "@keyframes"
			});
			continue;
		}
		const written = base.insideKeyframes === null ? declarations(frame.block, WIDE, base, FRAMES, messages, MOVING) : declarations(frame.block, WIDE, base, FRAMES_INSIDE, messages, MOVING_INSIDE);
		const place = places.map((stop) => stop.text).join(",");
		const css = [...written.normal, ...written.free].map(declared).join(";");
		if (css === "") continue;
		if (written.normal.length > 0) colours.push(`${place}{${written.normal.map(declared).join(";")}}`);
		all.push(`${place}{${css}}`);
		normal.push(...written.normal);
		free.push(...written.free);
		for (const stop of places) stops.set(stop.at, `${stops.get(stop.at) ?? ""}${css};`);
	}
	const lower = name[0].value.toLowerCase();
	const inside = free.length > 0;
	const plain = !inside || colours.length > 0;
	const as = (called, frames, own) => ({
		keyframes: called,
		css: `@keyframes ${called}{${frames.join("")}}`,
		of: own
	});
	return {
		name: lower,
		known: {
			stops,
			plain,
			inside,
			filters: free.some(isFilter),
			glass: free.some(isGlass),
			turns: onlyTurns(stops)
		},
		written: [...plain ? [as(`${base.prefix}-${lower}`, colours, normal)] : [], ...inside ? [as(insideName(base.prefix, lower), all, [...normal, ...free])] : []]
	};
}
function sanitizeCss(text, options) {
	return read$1(text, options).css;
}
function read$1(text, options) {
	const messages = [];
	const wide = options.list === "wide";
	const list = wide ? WIDE : NARROW;
	const version = options.version ?? 1;
	const later = version >= 2;
	const rules = rulesOf$1(tokenize(text), messages);
	const still = options.still === true && !later;
	const named = /* @__PURE__ */ new Set();
	const address = (name, size, cuts) => {
		named.add(name);
		const own = options.assets?.picture(name, size, cuts) ?? null;
		return own !== null && (ADDRESS$2.test(own) || assetName(own) !== null) ? own : null;
	};
	const letters = /* @__PURE__ */ new Set();
	const letter = (name) => {
		letters.add(name);
		return options.assets?.letter?.(name) ?? null;
	};
	let base = {
		keyframes: /* @__PURE__ */ new Set(),
		insideKeyframes: later ? /* @__PURE__ */ new Set() : null,
		prefix: options.keyframes,
		files: later,
		letter: later && wide ? letter : null,
		still,
		address
	};
	const known = /* @__PURE__ */ new Map();
	if (later) {
		const first = wide ? base : {
			...base,
			address: NAMED_ASSETS.picture
		};
		for (const rule of rules.slice(0, MAX_RULES)) {
			const own = rule.name === "keyframes" && rule.block !== null ? keyframesOf(rule, first, []) : null;
			if (own) known.set(own.name, own.known);
		}
		const names = (which) => new Set([...known].filter(([, own]) => own[which]).map(([name]) => name));
		base = {
			...base,
			keyframes: names("plain"),
			insideKeyframes: names("inside")
		};
	} else if (wide) base = {
		...base,
		keyframes: new Set(rules.filter((rule) => rule.kind === "at" && rule.name === "keyframes").map((rule) => trim(rule.prelude)[0]).filter((token) => token?.type === "ident" && SAFE_IDENT.test(token.value)).map((token) => token.value.toLowerCase()))
	};
	const pieces = [];
	const heads = [];
	let count = 0;
	const styleRule = (rule, within = null, box = false) => {
		const selectors = [];
		for (const group of splitCommas(rule.prelude)) {
			const read = selector(group, version, options.scope);
			const own = box && typeof read !== "string" && read.place === null ? "inside-only" : read;
			if (typeof own !== "string") {
				selectors.push(box ? {
					...own,
					needsFree: true,
					text: own.freeText
				} : own);
				heads.push(own.typed);
			} else messages.push({
				line: group[0]?.line ?? rule.line,
				kind: own,
				detail: later ? asTyped(group) : group.map((token) => token.value).join("").slice(0, MAX_DETAIL)
			});
		}
		if (selectors.length === 0 || rule.block === null) return;
		const told = /* @__PURE__ */ new Set();
		(later ? byReading(selectors, rule.block) : bySheet(selectors)).forEach((group, index) => {
			const own = [];
			const { normal, free, moves } = declarations(rule.block, list, base, group, own);
			for (const message of index === 0 || later ? own : []) {
				const key = `${message.line} ${message.kind} ${message.detail}`;
				if (index > 0 && told.has(key)) continue;
				told.add(key);
				messages.push(message);
			}
			const names = group.selectors.map((one) => one.text).join(",");
			const freeNames = group.selectors.map((one) => one.freeText).join(",");
			const add = (sheet, css, of, needs, more = {}) => {
				pieces.push({
					sheet,
					rest: group.rest,
					within,
					css,
					of,
					selectors: group.selectors,
					frees: needs || group.needsFree ? group.selectors : [],
					...more
				});
			};
			if (normal.length > 0) add("base", `${names}{${normal.map(declared).join(";")}}`, normal, false);
			const filters = free.filter(isFilter);
			const others = free.filter((one) => !filters.includes(one));
			if (others.length > 0) add("base", `${freeNames}{${others.map(declared).join(";")}}`, others, true);
			if (filters.length > 0) add("effects", `${freeNames}{${filters.map(declared).join(";")}}`, filters, true);
			const behind = () => group.selectors.map((one) => ({
				sheet: "plain",
				rest: group.rest,
				within,
				css: `${one.freeText}{background:${BEHIND[one.place]}}`,
				of: [],
				selectors: [],
				frees: group.selectors
			}));
			const glass = filters.some(isGlass);
			if (glass) pieces.push(...behind());
			const less = "@media (prefers-reduced-motion:no-preference)";
			const texts = (own) => own.map(({ name, text: every, inside }) => `${name}:${inside ?? every}`);
			if (!later) {
				if (moves.length > 0) add("base", `${less}{${names}{${texts(moves).join(";")}}}`, moves, false);
				return;
			}
			for (const animated of [false, true]) {
				const own = moves.filter(({ name }) => isAnimation(name) === animated);
				const inside = own.some((move) => move.inside !== null);
				const plain = own.filter((move) => move.text !== null).map((move) => ({
					...move,
					inside: null
				}));
				for (const [selected, needs, chosen] of [[
					names,
					false,
					inside && box ? [] : plain
				], [
					freeNames,
					true,
					inside ? own : []
				]]) {
					if (chosen.length === 0) continue;
					if (!animated) {
						add("base", `${less}{${selected}{${texts(chosen).join(";")}}}`, chosen, needs);
						continue;
					}
					const speed = chosen.reduce((before, { name, tokens }) => speedAfter(before, name, tokens), unsaid());
					const holds = chosen.some(({ name }) => [
						"animation",
						options.ends ? "animation-iteration-count" : "animation-name",
						HOLD
					].includes(name)) ? [playState(speed, options.ends)] : [];
					const { line, detail } = [...chosen].reverse().find(({ name }) => PACES.includes(name)) ?? chosen.at(-1);
					add("base", `${less}{${selected}{${[...texts(chosen.filter(({ name }) => name !== HOLD)), ...holds].join(";")}}}`, chosen, needs, {
						motion: {
							speed,
							on: group.selectors.flatMap((one) => one.on),
							rule,
							line,
							detail
						},
						instead: needs && !glass && speed.names?.some((name) => known.get(name)?.glass) ? behind() : []
					});
				}
			}
		});
	};
	for (const rule of rules) {
		count += 1;
		if (count > MAX_RULES) {
			messages.push({
				line: rule.line,
				kind: "too-many",
				detail: String(MAX_RULES)
			});
			break;
		}
		if (rule.kind === "qualified") {
			styleRule(rule);
			continue;
		}
		const box = later && rule.name === "container";
		if ((rule.name === "media" || box) && rule.block !== null) {
			const condition = box ? containerCondition(rule.prelude) : media(rule.prelude);
			if (condition === null) {
				messages.push({
					line: rule.line,
					kind: "at-rule",
					detail: `@${rule.name}`
				});
				continue;
			}
			const within = {
				condition: `@${rule.name} ${condition}`,
				typed: [{
					type: "at",
					value: rule.name,
					line: rule.line
				}, ...rule.prelude]
			};
			heads.push(within.typed);
			for (const child of rulesOf$1(rule.block, messages)) if (child.kind === "qualified") styleRule(child, within, box);
			else messages.push({
				line: child.line,
				kind: "at-rule",
				detail: `@${child.name}`
			});
			continue;
		}
		if (rule.name === "keyframes" && rule.block !== null && wide) {
			const own = keyframesOf(rule, base, messages);
			for (const one of own && !still ? own.written : []) for (const rest of [false, true]) pieces.push({
				sheet: "base",
				rest,
				within: null,
				selectors: [],
				frees: [],
				...one
			});
			continue;
		}
		if (later && ["import", "font-face"].includes(rule.name)) messages.push({
			line: rule.line,
			kind: "never-inside",
			detail: `@${rule.name} ${asTyped(rule.prelude)}`.trim().slice(0, MAX_DETAIL)
		});
		else messages.push({
			line: rule.line,
			kind: "at-rule",
			detail: `@${rule.name}`
		});
	}
	const written = later ? withoutFlashes(pieces, known, messages) : pieces;
	const sheets = (sheet) => ({
		dashboard: sheetOf(written, sheet, false),
		rest: sheetOf(written, sheet, true)
	});
	return {
		css: {
			...sheets("base"),
			effects: sheets("effects"),
			plain: sheets("plain"),
			messages,
			free: freePlaces(written.flatMap((piece) => piece.frees)),
			assets: [...named],
			letters: [...letters]
		},
		heads,
		pieces: written
	};
}
function withoutFlashes(pieces, keyframes, messages) {
	const { flashes, keepsOn } = speeds(keyframes);
	const refused = /* @__PURE__ */ new Map();
	const check = (around) => {
		for (const { motion } of pieces) if (motion && !refused.has(motion.rule) && flashes(motion.speed, around?.(motion.on))) refused.set(motion.rule, {
			line: motion.line,
			kind: "flash",
			detail: motion.detail
		});
	};
	check();
	const byPart = /* @__PURE__ */ new Map();
	for (const { motion } of pieces) if (motion && !refused.has(motion.rule)) for (const on of motion.on) byPart.set(on, together$2(byPart.get(on) ?? unsaid(), motion.speed));
	const around = (on) => on.reduce((before, part) => together$2(before, byPart.get(part)), unsaid());
	check(around);
	if (refused.size > 0) {
		messages.push(...refused.values());
		messages.sort((a, b) => a.line - b.line);
	}
	const left = pieces.filter(({ motion }) => !motion || !refused.has(motion.rule));
	const running = new Set(left.filter((piece) => piece.motion && keepsOn(piece.motion.speed, around(piece.motion.on))));
	const screens = new Set([...running].map((piece) => piece.rest));
	return left.flatMap((piece) => {
		const beside = screens.has(piece.rest) && (piece.keyframes || piece.motion);
		return [
			...running.has(piece) ? [] : [piece],
			...beside ? [{
				...piece,
				sheet: "effects"
			}] : [],
			...piece.instead ?? []
		];
	});
}
// src/theme/css/fake-alarm.ts
var NEAR$1 = .04;
var distance = (a, b) => Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b) / Math.sqrt(3);
var PAINTING = /* @__PURE__ */ new Set([
	"background",
	"background-color",
	"background-image",
	"box-shadow"
]);
function hexColour(hex) {
	const full = hex.length <= 4 ? [...hex].map((c) => c + c).join("") : hex;
	return {
		r: parseInt(full.slice(0, 2), 16) / 255,
		g: parseInt(full.slice(2, 4), 16) / 255,
		b: parseInt(full.slice(4, 6), 16) / 255,
		a: 1
	};
}
var colourOf = (hex) => hexColour(hex.slice(1));
function coloursIn(value, tokens) {
	const found = [];
	for (const match of value.matchAll(/#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})\b/gi)) found.push(hexColour(match[1].toLowerCase()));
	for (const match of value.matchAll(/rgba?\(([^)]*)\)/gi)) {
		const parts = match[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3);
		const channel = (part) => part.endsWith("%") ? Number(part.slice(0, -1)) / 100 : Number(part) / 255;
		if (parts.length === 3 && parts.every((part) => Number.isFinite(channel(part)))) found.push({
			r: channel(parts[0]),
			g: channel(parts[1]),
			b: channel(parts[2]),
			a: 1
		});
	}
	for (const match of value.matchAll(/var\((--[a-z0-9-]+)\)/gi)) found.push(...coloursOf(`var(${match[1]})`, tokens) ?? []);
	return found;
}
var PAINTING_INSIDE = /* @__PURE__ */ new Set([...PAINTING, "filter"]);
var LINES$1 = /^(border(-(top|right|bottom|left))?(-color)?|border-style|outline(-color|-style)?|text-decoration(-color|-line)?|text-shadow)$/;
var lined = (part) => placeOf$1(part) !== null || PLAN_PARTS.includes(part) && part !== "plan-drawing";
var IN_LETTERS = /^(border|outline).*\b(solid|dashed|dotted|double|groove|ridge|inset|outset)\b|^text-decoration(-line)?:.*\b(underline|overline|line-through)\b|^(box|text)-shadow:(?!none)|^filter:.*drop-shadow\(/;
var HOLDING_BLOCKS = HOLDING_PARTS.filter((part) => part === "block" || BLOCK_PARTS.includes(part));
var TEMPLATE = [
	{
		parts: ["tpl"],
		tokens: [],
		open: true,
		tile: true
	},
	{
		parts: HOLDING_BLOCKS,
		tokens: [],
		open: true,
		tile: true,
		times: 5
	},
	{
		parts: ["block", ...BLOCK_PARTS],
		tokens: [],
		open: true,
		tile: true,
		times: 5
	}
];
var PLAN = [
	{
		parts: ["plan-drawing"],
		tokens: ["--plan-floor"],
		open: false,
		tile: true
	},
	{
		parts: [],
		tokens: ["--plan-room"],
		open: true,
		tile: true
	},
	{
		parts: ["plan-room"],
		tokens: [],
		open: true,
		tile: true
	},
	{
		parts: ["plan-item"],
		tokens: ["--plan-item"],
		open: true,
		tile: true
	},
	{
		parts: ["plan-name", "plan-value"],
		tokens: ["--plan-plate", "--plan-pill-bg"],
		open: true,
		tile: true
	}
];
var DRAWN$1 = ["plan-room", "plan-item"];
var FILLED = [
	"block-bar",
	"block-ring",
	"block-icon",
	"block-chip",
	"block-image",
	"block-chart"
];
var HANDED = [
	"block-bar",
	"block-ring",
	"block-icon",
	"block-image",
	"block-chart"
];
var LETTERED = [
	"tile",
	"tile-inside",
	"flow"
];
var LAYERS = [
	{
		parts: ["page"],
		tokens: ["--page-bg"],
		open: false,
		tile: false
	},
	{
		parts: ["page-backdrop"],
		tokens: [],
		open: true,
		tile: false
	},
	{
		parts: [],
		tokens: ["--c-surface-container-low"],
		open: true,
		tile: false
	},
	{
		parts: ["popup-backdrop"],
		tokens: [],
		open: true,
		tile: false
	},
	{
		parts: ["section"],
		tokens: ["--section-bg"],
		open: true,
		tile: false
	},
	{
		parts: ["section-backdrop"],
		tokens: [],
		open: true,
		tile: false
	},
	PLAN,
	[
		{
			parts: ["flow"],
			tokens: ["--flow-bg"],
			open: false,
			tile: true
		},
		{
			parts: ["tile-inside"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: ["tile-backdrop"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: ["tile-head"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: ["tile-text"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: ["tile-icon", "tile-name"],
			tokens: [],
			open: true,
			tile: true
		},
		...TEMPLATE
	],
	[
		{
			parts: ["camera"],
			tokens: ["--camera-bg"],
			open: false,
			tile: true
		},
		{
			parts: ["tile-inside"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: ["tile-backdrop"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: ["camera-frame"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: [],
			tokens: ["--camera-bg"],
			open: true,
			tile: true
		},
		{
			parts: ["tile-head"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: ["tile-text"],
			tokens: [],
			open: true,
			tile: true
		},
		{
			parts: [
				"tile-icon",
				"tile-name",
				"tile-state"
			],
			tokens: [],
			open: true,
			tile: true
		}
	],
	{
		parts: ["tile"],
		tokens: [
			"--tile-bg",
			"--tile-on-bg",
			"--tile-frameless-bg"
		],
		open: false,
		tile: true
	},
	{
		parts: ["tile-inside"],
		tokens: [],
		open: true,
		tile: true
	},
	{
		parts: ["tile-backdrop"],
		tokens: [],
		open: true,
		tile: true
	},
	[{
		parts: [
			"slider",
			"mood",
			"person",
			"variable",
			"timeline-item"
		],
		tokens: [],
		open: true,
		tile: true
	}],
	[{
		parts: ["chart-strip"],
		tokens: [],
		open: true,
		tile: true
	}, {
		parts: ["chart"],
		tokens: [],
		open: true,
		tile: true
	}],
	TEMPLATE,
	{
		parts: ["tile-head", "list"],
		tokens: [],
		open: true,
		tile: true
	},
	{
		parts: ["tile-text", "list-item"],
		tokens: [],
		open: true,
		tile: true
	},
	{
		parts: [
			"tile-icon",
			"tile-name",
			"tile-state",
			"tile-value"
		],
		tokens: [],
		open: true,
		tile: true
	},
	{
		parts: ["tile-picture"],
		tokens: [],
		open: true,
		tile: true
	}
];
var plainOf = (layers) => layers.filter((layer) => "parts" in layer && layer.tokens.length > 0);
var PLAIN_TILE = plainOf(LAYERS);
var PLAIN_PLAN = [...PLAIN_TILE.filter(({ tile }) => !tile), ...plainOf(PLAN.slice(0, 2))];
var HELD_IN = {
	"tile-icon": ["tile-head"],
	"tile-picture": ["tile-icon", "tile-head"],
	"tile-text": ["tile-head"],
	"tile-name": ["tile-text", "tile-head"],
	"tile-state": ["tile-text", "tile-head"],
	"tile-value": ["tile-text", "tile-head"],
	...Object.fromEntries(["block", ...BLOCK_PARTS].map((part) => [part, [HOLDING_BLOCKS, "tpl"]]))
};
var declarationsOf = (block) => block.split(";").flatMap((declaration) => {
	const at = declaration.indexOf(":");
	return at < 0 ? [] : [{
		property: declaration.slice(0, at).trim(),
		value: declaration.slice(at + 1).trim()
	}];
});
function rulesOf(css) {
	const text = css.replace(/url\("(?!asset:)[^"]*"\)/g, "url()");
	return {
		rules: [...text.matchAll(/((?:mh-app::part\([^)]*\)[^,{]*,?)+)\{([^}]*)\}/g)].map(([, names, block]) => ({
			selectors: [...names.matchAll(/::part\(([^)]*)\)/g)].map((match) => match[1].split(" ")),
			declarations: declarationsOf(block)
		})),
		keyframes: new Map([...text.matchAll(/@keyframes ([\w-]+)\{((?:[^{}]*\{[^{}]*\})*)\}/g)].map(([, name, stops]) => [name, [...stops.matchAll(/\{([^{}]*)\}/g)].flatMap(([, block]) => declarationsOf(block))]))
	};
}
var MOST_COLOURS = 64;
var MOST_GROUNDS = 400;
var MOST_BESIDE = 80;
var MOST_CHANGES = 16;
var MOST_PLAIN = 16;
var paintedBy = (part, declarations, known) => [...new Set(declarations.filter(({ property }) => PAINTING_INSIDE.has(property) || lined(part) && LINES$1.test(property) || property === "color" && (DRAWN$1.includes(part) || FILLED.includes(part))).map(({ property, value }) => `${property}:${value}`))].flatMap((painting) => {
	const own = coloursIn$1(painting.slice(painting.indexOf(":") + 1), known);
	if (own.length === 0 && IN_LETTERS.test(painting)) return known.letters;
	return own.length === 0 && painting.startsWith("background:") && !painting.includes("url(") ? [CLEAR] : own;
});
var spread$1 = (all, most) => all.length <= most ? all : Array.from({ length: most }, (_, at) => all[Math.round(at * (all.length - 1) / (most - 1))]);
var valuesOf = (declarations, name) => [...new Set(declarations.filter(({ property }) => property === name).map(({ value }) => value))];
var bendsOf = (filters) => spread$1([...filters].sort().map(bentBy).filter((bend) => bend !== null), MOST_CHANGES);
function changesOf(declarations) {
	return [spread$1([...new Set(valuesOf(declarations, "opacity").map((value) => parseFloat(value) / (value.endsWith("%") ? 100 : 1)))].sort((one, other) => one - other), MOST_CHANGES).map((by) => (colour) => ({
		...colour,
		a: colour.a * by
	})), bendsOf(valuesOf(declarations, "filter"))];
}
var cellOf = ({ r, g, b, a }, steps) => ((Math.round(r * steps) * (steps + 1) + Math.round(g * steps)) * (steps + 1) + Math.round(b * steps)) * (steps + 1) + Math.round(a * steps);
var unlike = (colours) => [...new Map(colours.map((colour) => [cellOf(colour, 255), colour])).values()];
var nearest$2 = (all, most, far) => all.length <= most ? all : all.map((own) => ({
	own,
	far: far(own)
})).sort((one, other) => one.far - other.far).slice(0, most).map(({ own }) => own);
function once(read) {
	const before = /* @__PURE__ */ new Map();
	return (part) => {
		if (!before.has(part)) before.set(part, read(part));
		return before.get(part);
	};
}
function saidIn(css) {
	const { rules, keyframes } = rulesOf(css);
	const every = [...rules.flatMap(({ declarations }) => declarations), ...[...keyframes.values()].flat()];
	const set = /* @__PURE__ */ new Map();
	for (const { property, value } of every) if (property.startsWith("--")) set.set(property, (set.get(property) ?? /* @__PURE__ */ new Set()).add(value));
	return {
		every,
		set,
		of: once((part) => {
			const own = rules.filter(({ selectors }) => selectors.some((names) => names.includes(part) && !names.includes("alert"))).flatMap(({ declarations }) => declarations);
			const moves = [...valuesOf(own, "animation"), ...valuesOf(own, "animation-name")].flatMap((value) => value.split(/[\s,]+/));
			return [...own, ...[...new Set(moves)].flatMap((name) => keyframes.get(name) ?? [])];
		})
	};
}
function insideFakes({ every, set, of: saidOf }, tokens, alarm, pictures, there) {
	let lamps = null;
	const given = (name) => {
		if (isLiveLamp(name)) return lamps ??= lampsOnPage(tokens);
		const value = tokens[name];
		return value === void 0 ? [] : [value];
	};
	const far = (colour) => distance(colour, alarm);
	const near = (colour) => far(colour) < NEAR$1;
	const theme = {
		valuesOf: given,
		letters: [],
		read: /* @__PURE__ */ new Map()
	};
	const white = [{
		colour: {
			r: 1,
			g: 1,
			b: 1,
			a: 1
		},
		own: false
	}];
	const plainOn = (layers) => layers.reduce((under, { tokens: names, open }) => unlike([...open ? [CLEAR] : [], ...names.flatMap((name) => coloursIn$1(`var(${name})`, theme))].flatMap((top) => under.map((colour) => over(top, colour)))).slice(0, MOST_PLAIN), [white[0].colour]);
	const seenOn = (layers) => {
		const [plain, before] = [plainOn(layers), /* @__PURE__ */ new Map()];
		return (colour) => {
			if (colour.a === 1) return far(colour);
			const cell = cellOf(colour, 255);
			if (!before.has(cell)) before.set(cell, Math.min(...plain.map((under) => far(over(colour, under)))));
			return before.get(cell);
		};
	};
	const [onTile, onPlan] = [seenOn(PLAIN_TILE), seenOn(PLAIN_PLAN)];
	const few = (colours, most = MOST_COLOURS, seen = onTile) => colours.length <= most ? colours : nearest$2(unlike(colours), most, seen);
	const known = {
		valuesOf: (name) => [...given(name), ...set.get(name) ?? []],
		letters: few([.../* @__PURE__ */ new Set([
			"var(--tile-fg)",
			"var(--tile-on-fg)",
			...valuesOf(every, "color")
		])].flatMap((value) => coloursIn$1(value, theme))),
		few,
		pictures: (name) => pictures(name).map(colourOf),
		read: /* @__PURE__ */ new Map()
	};
	if ([...set.values()].some((values) => [...values].some((value) => coloursIn$1(value, known).some(near)))) return true;
	const painted = once((part) => {
		const seen = PLAN_PARTS.includes(part) ? onPlan : onTile;
		const heldIn = HELD_IN[part] ?? [];
		const around = HANDED.includes(part) && there(part) ? heldIn.flat() : [];
		const handed = [...around, ...around.length > 0 && [part, ...around].some((own) => saidOf(own).length > 0) ? LETTERED : []].flatMap(saidOf).filter(({ property }) => property === "color");
		return [part, ...heldIn].flatMap((own) => changesOf([own].flat().flatMap(saidOf))).reduce((colours, changes) => few([...colours, ...changes.flatMap((change) => colours.map(change))], MOST_COLOURS, seen), few(paintedBy(part, [...saidOf(part), ...handed], known), MOST_COLOURS, seen));
	});
	const fewGrounds = (grounds, most) => nearest$2(grounds, most, ({ colour, own }) => own ? far(colour) : -1);
	const photo = photoGrounds(tokens, pictures);
	const fakes = (layers, beneath, most) => {
		let grounds = fewGrounds(beneath, most);
		for (const layer of layers) {
			if (!("parts" in layer)) {
				if (fakes(layer, grounds, MOST_BESIDE)) return true;
				continue;
			}
			const { parts: names, tokens: surfaces, open, tile, times = 1 } = layer;
			const glass = bendsOf(names.flatMap((part) => valuesOf(saidOf(part), "backdrop-filter")));
			const [before, after] = [theme, known].map((from) => surfaces.flatMap((name) => coloursIn$1(`var(${name})`, from)));
			const own = [...few([...after.filter((colour) => !before.some((other) => other.a === colour.a && distance(other, colour) === 0)), ...names.flatMap(painted)], MOST_COLOURS, layers === PLAN ? onPlan : onTile), ...names.includes("page-backdrop") ? photo : []];
			const tops = [...[...open ? [CLEAR] : [], ...before].map((colour) => ({
				colour,
				own: false
			})), ...own.map((colour) => ({
				colour,
				own: true
			}))];
			let fresh = grounds;
			for (let time = 0; time < times && fresh.length > 0; time += 1) {
				const under = glass.length === 0 ? fresh : fewGrounds([...fresh, ...glass.flatMap((bend) => fresh.map(({ colour }) => ({
					colour: bend(colour),
					own: true
				})))], most);
				const all = /* @__PURE__ */ new Map();
				const see = (ground) => {
					const cell = cellOf(ground.colour, 100) * 2 + Number(ground.own);
					if (!all.has(cell)) all.set(cell, ground);
				};
				if (time > 0) grounds.forEach(see);
				for (const top of tops) {
					const { a } = top.colour;
					(a === 0 ? under : a === 1 ? [top] : under.map((ground) => ({
						colour: over(top.colour, ground.colour),
						own: top.own || ground.own
					}))).forEach(see);
				}
				if (tile && [...all.values()].some(({ colour, own: shows }) => shows && near(colour))) return true;
				const there = new Set(grounds);
				grounds = fewGrounds([...all.values()], most);
				fresh = grounds.filter((ground) => !there.has(ground));
			}
		}
		return false;
	};
	return fakes(LAYERS, white, MOST_GROUNDS);
}
var judged = /* @__PURE__ */ new Map();
var MOST_JUDGED = 8;
var written$2 = /* @__PURE__ */ new WeakMap();
function textOf$4(tokens) {
	const text = written$2.get(tokens) ?? JSON.stringify(tokens);
	written$2.set(tokens, text);
	return text;
}
function cssFakesAlarm(text, tokens, version = 1, pictures = () => [], scope) {
	if (text.trim() === "") return false;
	const named = version >= 2 ? [...assetsIn(text), ...assetsIn(tokens["--page-photo"] ?? "")] : [];
	const what = [
		JSON.stringify([
			version,
			named.map(pictures),
			...scope ? [[...scope]] : []
		]),
		textOf$4(tokens),
		text
	].join("\n");
	const before = judged.get(what);
	if (before !== void 0) return before;
	const fakes = judge(text, tokens, version, pictures, scope);
	judged.set(what, fakes);
	if (judged.size > MOST_JUDGED) judged.delete(judged.keys().next().value);
	return fakes;
}
var ALARMS$2 = ["--tile-alert-bg", "--tile-icon-alert-bg"];
function looksLikeAlarm({ colours = [], average }, tokens) {
	const alarms = ALARMS$2.flatMap((name) => coloursOf(tokens[name] ?? "", tokens) ?? []);
	return [colours[0], average].some((own) => own !== void 0 && alarms.some((alarm) => distance(colourOf(own), alarm) < NEAR$1));
}
var onParts = (css, scope) => css.replace(/\[part~="([^"]*)"\]/g, (_, name) => (scope.get(name) ?? []).map((part) => `mh-app::part(${part})`).join(","));
var lastRead = null;
function usedOf(text, version, scope) {
	if (lastRead?.text !== text || lastRead.version !== version || lastRead.scope !== scope) {
		const css = sanitizeCss(text, {
			list: "wide",
			keyframes: "k",
			version,
			assets: NAMED_ASSETS,
			...scope ? { scope } : {}
		});
		const sheets = [
			css.dashboard,
			css.effects.dashboard,
			css.plain.dashboard
		].join("");
		lastRead = {
			text,
			version,
			scope,
			css,
			inside: version >= 2 ? saidIn(scope ? onParts(sheets, scope) : sheets) : null
		};
	}
	return lastRead;
}
function judge(text, tokens, version, pictures, scope) {
	const alarm = coloursOf(tokens["--tile-alert-bg"] ?? "", tokens)?.[0];
	if (!alarm) return false;
	const { css: { dashboard }, inside } = usedOf(text, version, scope);
	if (inside) {
		const inIt = scope && new Set([...scope.values()].flat());
		return insideFakes(inside, tokens, alarm, pictures, (part) => inIt?.has(part) ?? true);
	}
	const near = (value) => coloursIn(value, tokens).some((colour) => distance(colour, alarm) < NEAR$1);
	for (const rule of dashboard.matchAll(/((?:mh-app::part\([^)]*\)[^,{]*,?)+)\{([^}]*)\}/g)) {
		const plainTile = [...rule[1].matchAll(/::part\(([^)]*)\)/g)].map((match) => match[1].split(" ")).some((names) => (names.includes("tile") || names.includes("tile-icon")) && !names.includes("alert"));
		for (const declaration of rule[2].split(";")) {
			const at = declaration.indexOf(":");
			if (at < 0) continue;
			const property = declaration.slice(0, at);
			const value = declaration.slice(at + 1);
			if (property.startsWith("--") && near(value)) return true;
			if (plainTile && PAINTING.has(property) && near(value)) return true;
		}
	}
	return false;
}
// src/files/no-tile.ts
var ALARMS$1 = [
	{
		"--tile-alert-bg": "#ffdad6",
		"--tile-icon-alert-bg": "#ba1a1a"
	},
	{
		"--tile-alert-bg": "#93000a",
		"--tile-icon-alert-bg": "#ffb4ab"
	},
	...[
		"#cf2c27",
		"#ff5449",
		"#98000a",
		"#ffaea4"
	].map((red) => ({ "--tile-alert-bg": red }))
];
// src/files/svg-length.ts
var lineOf = (length, parts) => ({
	length: Number.isNaN(length) ? Infinity : length,
	parts
});
var TAKES = {
	M: 2,
	L: 2,
	H: 1,
	V: 1,
	C: 6,
	S: 4,
	Q: 4,
	T: 2,
	A: 7,
	Z: 0
};
var LETTER = /[MLHVCSQTAZ]/iy;
var NUMBER$4 = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/iy;
var FLAG = /[01]/y;
var [SPACE$2, COMMA] = [32, 44];
function arcLength(x, y, [across, down, turn, large]) {
	const [rx, ry, angle] = [
		Math.abs(across),
		Math.abs(down),
		turn * Math.PI / 180
	];
	if (!rx || !ry || !x && !y) return Math.hypot(x, y);
	const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
	const half = Math.hypot((cos * x + sin * y) / 2 / rx, (cos * y - sin * x) / 2 / ry);
	const small = 2 * Math.asin(Math.min(1, half));
	return (large ? 2 * Math.PI - small : small) * Math.max(rx, ry) * Math.max(1, half);
}
function pathLine(path) {
	let at = 0;
	const next = (pattern) => {
		while (path.charCodeAt(at) <= SPACE$2 || path.charCodeAt(at) === COMMA) at += 1;
		pattern.lastIndex = at;
		if (!pattern.test(path)) return "";
		const from = at;
		at = pattern.lastIndex;
		return path.slice(from, at);
	};
	let [x, y, startX, startY, pullX, pullY, length] = [
		0,
		0,
		0,
		0,
		0,
		0,
		0
	];
	let [letter, kind, before] = [
		"",
		"",
		""
	];
	let [takes, parts] = [0, 0];
	const numbers = [];
	for (;;) {
		const said = next(LETTER);
		if (said) {
			letter = said;
			kind = said.toUpperCase();
			takes = TAKES[kind];
		} else if (!takes) return lineOf(length, parts);
		for (let place = 0; place < takes; place += 1) {
			const number = next(kind === "A" && (place === 3 || place === 4) ? FLAG : NUMBER$4);
			if (!number) return lineOf(length, parts);
			numbers[place] = Number(number);
		}
		const [fromX, fromY] = [x, y];
		if (kind === "Z") {
			x = startX;
			y = startY;
		} else {
			const [zeroX, zeroY] = letter === kind ? [0, 0] : [x, y];
			if (kind !== "V") x = zeroX + numbers[kind === "H" ? 0 : takes - 2];
			if (kind !== "H") y = zeroY + numbers[takes - 1];
			if (takes === 4 || takes === 6 || kind === "T") {
				const [firstX, firstY] = kind === "C" || kind === "Q" ? [zeroX + numbers[0], zeroY + numbers[1]] : (kind === "S" ? before === "C" || before === "S" : before === "Q" || before === "T") ? [2 * fromX - pullX, 2 * fromY - pullY] : [fromX, fromY];
				[pullX, pullY] = kind === "C" || kind === "S" ? [zeroX + numbers[takes - 4], zeroY + numbers[takes - 3]] : [firstX, firstY];
				length += Math.hypot(firstX - fromX, firstY - fromY) + Math.hypot(pullX - firstX, pullY - firstY) + Math.hypot(x - pullX, y - pullY);
			}
		}
		parts += kind === "M" ? 0 : 1;
		if (kind === "M") {
			startX = x;
			startY = y;
			letter = letter === "M" ? "L" : "l";
			kind = "L";
		} else if (kind === "A") length += arcLength(x - fromX, y - fromY, numbers);
		else if (takes < 4 && kind !== "T") length += Math.hypot(x - fromX, y - fromY);
		before = kind;
	}
}
function stretch(a, b, c, d) {
	const all = a * a + b * b + c * c + d * d;
	return Math.sqrt((all + Math.sqrt(Math.max(0, all * all - 4 * (a * d - b * c) ** 2))) / 2);
}
var lean = [[1], (angle) => stretch(1, Math.tan(angle * Math.PI / 180), 0, 1)];
var MOVES = /* @__PURE__ */ new Map([
	["matrix", [[6], (a, b, c, d) => stretch(a, b, c, d)]],
	["scale", [[1, 2], (x, y = x) => Math.max(Math.abs(x), Math.abs(y))]],
	["translate", [[1, 2], () => 1]],
	["rotate", [[1, 3], () => 1]],
	["skewX", lean],
	["skewY", lean]
]);
var MOVE = /[ ,]*([a-zA-Z]+) ?\(([\d .,eE+-]*)\)/y;
function growthOf(moves) {
	let growth = 1;
	let at = 0;
	do {
		MOVE.lastIndex = at;
		const [, name = "", inside = ""] = MOVE.exec(moves) ?? [];
		const numbers = [];
		const rest = inside.replace(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/gi, (number) => {
			numbers.push(Number(number));
			return "n";
		});
		const [counts, grows] = MOVES.get(name) ?? [];
		if (!counts?.includes(numbers.length) || !/^ ?n(?:(?: ?, ?| ?)n)* ?$/.test(rest)) return null;
		growth *= grows(...numbers);
		at = MOVE.lastIndex;
	} while (/[^ ,]/.test(moves.slice(at)));
	return growth;
}
var UNITS$1 = {
	px: 1,
	pt: 4 / 3,
	pc: 16,
	in: 96,
	cm: 96 / 2.54,
	mm: 9.6 / 2.54,
	em: 16,
	ex: 8
};
function inPixels(value, view) {
	const [, unit = "px"] = /([a-z]{2}|%)$/.exec(value ?? "") ?? [];
	const number = parseFloat(value ?? "0");
	return unit === "%" ? number / 100 * view : number * UNITS$1[unit];
}
function shapeLine(name, given, view) {
	if (name === "path") return pathLine(given("d") ?? "");
	if (name === "polyline" || name === "polygon") {
		const { length, parts } = pathLine(`M${given("points") ?? ""}`);
		return name === "polyline" ? lineOf(length, parts) : lineOf(2 * length, 2 * parts);
	}
	const size = (key) => inPixels(given(key), view);
	const apart = (from, to) => `${given(from)}${given(to)}`.includes("%") ? Math.abs(size(from)) + Math.abs(size(to)) : size(to) - size(from);
	if (name === "line") return lineOf(Math.hypot(apart("x1", "x2"), apart("y1", "y2")), 1);
	const [width, height] = name === "rect" ? [size("width"), size("height")] : name === "circle" ? [2 * size("r"), 2 * size("r")] : [2 * size("rx"), 2 * size("ry")];
	return lineOf(2 * (Math.abs(width) + Math.abs(height)), 4);
}
// src/files/svg-clean.ts
var MOST$5 = {
	elements: 2e3,
	depth: 16,
	path: 1e5,
	value: 1e3,
	copies: 5e3,
	drawn: 5e5,
	reach: 64,
	stops: 2e5,
	looks: 1e5,
	line: 2e3,
	far: 15e3,
	edges: 15e3,
	pieces: 2e4
};
var SCREEN = 2e3;
var SMALL = 24;
var SEEN$1 = 3;
var Refused = class extends Error {
	why;
	constructor(why) {
		super(why);
		this.why = why;
	}
};
var refuse$1 = (why) => {
	throw new Refused(why);
};
var SHAPES$1 = /* @__PURE__ */ new Set([
	"path",
	"rect",
	"circle",
	"ellipse",
	"line",
	"polyline",
	"polygon"
]);
var GRADIENTS = /* @__PURE__ */ new Set(["linearGradient", "radialGradient"]);
var COPIED = /* @__PURE__ */ new Set([
	...SHAPES$1,
	"svg",
	"g",
	"symbol",
	"use"
]);
var STORED = /* @__PURE__ */ new Set([
	...GRADIENTS,
	"defs",
	"symbol",
	"clipPath",
	"mask"
]);
var COLOURS = new Set("aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen transparent currentcolor inherit".split(" "));
var POSITIVE = "(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:[eE][+-]?\\d+)?";
var NUMBER$3 = `[+-]?${POSITIVE}`;
var UNIT = "(?:px|pt|pc|mm|cm|in|em|ex|%)?";
var LENGTH = NUMBER$3 + UNIT;
var PIECE = `\\+?${POSITIVE}${UNIT}`;
var like = (pattern, flags = "") => {
	const whole = new RegExp(`^(?:${pattern})$`, flags);
	return (value) => whole.test(value) ? value : null;
};
var words = (...list) => (value) => list.includes(value) ? value : null;
var length = like(LENGTH);
var part = like(`${NUMBER$3}%?`);
var units = words("userSpaceOnUse", "objectBoundingBox");
var rule = words("nonzero", "evenodd", "inherit");
var moves = (value) => growthOf(value) === null ? null : value;
var points = like("[\\d.+-][\\d .,eE+-]*");
var written$1 = like("#(?:[\\da-f]{3,4}|[\\da-f]{6}|[\\da-f]{8})|(?:rgb|hsl)a?\\((?:[\\d .,%/+-]|deg)*\\)", "i");
var colour = (value) => /^[a-z]+$/i.test(value) && COLOURS.has(value.toLowerCase()) ? value : written$1(value);
var plainPaint = (value) => value.toLowerCase() === "none" ? "none" : colour(value);
var URL_OF_ONE = /^url\( ?(["']?)#([^\s"')]+)\1 ?\) ?(.*)$/i;
function paint(value) {
	const [, , id, or = ""] = URL_OF_ONE.exec(value) ?? [];
	if (id === void 0) return plainPaint(value);
	return or === "" || plainPaint(or) !== null ? {
		id,
		kinds: GRADIENTS,
		url: true,
		or
	} : null;
}
var pointsAt = (kind) => {
	const kinds = /* @__PURE__ */ new Set([kind]);
	return (value) => {
		const [, , id, or] = URL_OF_ONE.exec(value) ?? [];
		return id === void 0 ? words("none")(value) : or === "" ? {
			id,
			kinds,
			url: true,
			or: null
		} : null;
	};
};
var link = (kinds) => (value) => /^#[^\s]+$/.test(value) ? {
	id: value.slice(1),
	kinds,
	url: false,
	or: null
} : null;
function view(value) {
	const four = value.split(/ ?, ?| /).map((number) => /^[\d.eE+-]+$/.test(number) ? Number(number) : NaN);
	return four.length === 4 && four.every(Number.isFinite) && four[2] > 0 && four[3] > 0 ? four.join(" ") : null;
}
var formsOf = (forms) => new Map(Object.entries(forms));
var LOOKS = formsOf({
	color: colour,
	opacity: part,
	display: words("none", "inline"),
	visibility: words("visible", "hidden", "collapse", "inherit"),
	fill: paint,
	"fill-opacity": part,
	"fill-rule": rule,
	"clip-rule": rule,
	stroke: paint,
	"stroke-opacity": part,
	"stroke-width": like(PIECE),
	"stroke-dashoffset": length,
	"stroke-miterlimit": part,
	"stroke-dasharray": like(`none|${PIECE}(?:(?: ?, ?| )${PIECE})*`),
	"stroke-linecap": words("butt", "round", "square", "inherit"),
	"stroke-linejoin": words("miter", "round", "bevel", "inherit"),
	"stop-color": colour,
	"stop-opacity": part,
	"clip-path": pointsAt("clipPath"),
	mask: pointsAt("mask"),
	"mask-type": words("alpha", "luminance"),
	"paint-order": like("normal|(?:fill|stroke|markers)(?: (?:fill|stroke|markers)){0,2}"),
	"vector-effect": words("none", "non-scaling-stroke")
});
var place = {
	x: length,
	y: length,
	width: length,
	height: length
};
var opening = {
	...place,
	viewBox: view,
	preserveAspectRatio: like("none|xM(?:in|id|ax)YM(?:in|id|ax)(?: (?:meet|slice))?")
};
var gradient = {
	gradientUnits: units,
	gradientTransform: moves,
	spreadMethod: words("pad", "reflect", "repeat"),
	href: link(GRADIENTS)
};
var corners = { points };
var OWN = {
	svg: opening,
	symbol: opening,
	g: {},
	defs: {},
	use: {
		...place,
		href: link(COPIED)
	},
	path: { d: like("[Mm][MmZzLlHhVvCcSsQqTtAa\\d .,eE+-]*") },
	rect: {
		...place,
		rx: length,
		ry: length
	},
	circle: {
		cx: length,
		cy: length,
		r: length
	},
	ellipse: {
		cx: length,
		cy: length,
		rx: length,
		ry: length
	},
	line: {
		x1: length,
		y1: length,
		x2: length,
		y2: length
	},
	polyline: corners,
	polygon: corners,
	linearGradient: {
		x1: length,
		y1: length,
		x2: length,
		y2: length,
		...gradient
	},
	radialGradient: {
		cx: length,
		cy: length,
		r: length,
		fx: length,
		fy: length,
		fr: length,
		...gradient
	},
	stop: { offset: part },
	clipPath: { clipPathUnits: units },
	mask: {
		...place,
		maskUnits: units,
		maskContentUnits: units
	}
};
var ELEMENTS = new Map(Object.entries(OWN).map(([name, forms]) => [name, formsOf({
	transform: moves,
	...forms
})]));
var NEEDS = /* @__PURE__ */ new Map([
	["path", ["d"]],
	["rect", ["width", "height"]],
	["circle", ["r"]],
	["ellipse", ["rx", "ry"]],
	["polyline", ["points"]],
	["polygon", ["points"]],
	["use", ["href"]]
]);
var fits = (name, parent) => GRADIENTS.has(parent) ? name === "stop" : name !== "stop" && parent !== "stop" && parent !== "use" && !SHAPES$1.has(parent);
var SVG = "http://www.w3.org/2000/svg";
var XLINK = "http://www.w3.org/1999/xlink";
var KNOWN = /* @__PURE__ */ new Map([
	["", SVG],
	["xlink", XLINK],
	["xml", "http://www.w3.org/XML/1998/namespace"]
]);
var NO_LETTER = /[\0-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/;
var WORD$1 = "[\\p{L}_][\\p{L}\\p{N}_.-]*";
var NAME$2 = `(?:${WORD$1}:)?${WORD$1}`;
var START$1 = new RegExp(`<(${NAME$2})`, "uy");
var END$2 = new RegExp(`</(${NAME$2})\\s*>`, "uy");
var ATTRIBUTE$1 = new RegExp(`\\s+(${NAME$2})\\s*=\\s*(?:"([^"<]*)"|'([^'<]*)')`, "uy");
var CLOSE = /\s*(\/?)>/y;
var REFERENCE = new RegExp(`&(?:#(\\d+)|#x([\\da-fA-F]+)|(${WORD$1}))?(;?)`, "gu");
var REFERENCES = /* @__PURE__ */ new Map([
	["lt", "<"],
	["gt", ">"],
	["amp", "&"],
	["quot", "\""],
	["apos", "'"]
]);
function here(pattern, text, at) {
	pattern.lastIndex = at;
	const found = pattern.exec(text);
	return found && {
		found,
		end: pattern.lastIndex
	};
}
function letter(code) {
	const sign = code <= 1114111 && (code < 55296 || code > 57343) ? String.fromCodePoint(code) : "\0";
	return NO_LETTER.test(sign) ? refuse$1("broken") : sign;
}
var plain$4 = (text) => !text.includes("&") ? text : text.replace(REFERENCE, (_, number, hex, word, end) => {
	if (!end) return refuse$1("broken");
	if (number) return letter(parseInt(number, 10));
	if (hex) return letter(parseInt(hex, 16));
	return word ? REFERENCES.get(word) ?? refuse$1("dtd") : refuse$1("broken");
});
function split(name) {
	const colon = name.indexOf(":");
	return colon < 0 ? ["", name] : [name.slice(0, colon), name.slice(colon + 1)];
}
function parse(text) {
	const open = [];
	let root = null;
	let styles = "";
	let count = 0;
	const outside = () => refuse$1(root ? "broken" : "not-svg");
	const spaceOf = (prefix) => {
		for (let level = open.length - 1; level >= 0; level -= 1) {
			const space = open[level].spaces.get(prefix);
			if (space !== void 0) return space;
		}
		return KNOWN.get(prefix) ?? refuse$1("broken");
	};
	const say = (words) => {
		const top = open.at(-1);
		if (top?.sheet) styles += words;
		if (!top && words.trim() !== "") outside();
	};
	const past = (end, from) => {
		const found = text.indexOf(end, from);
		return found < 0 ? refuse$1("broken") : found + end.length;
	};
	const start = (at) => {
		const { found: [, tag = ""], end } = here(START$1, text, at) ?? outside();
		const all = /* @__PURE__ */ new Map();
		let next = end;
		for (let one = here(ATTRIBUTE$1, text, next); one; one = here(ATTRIBUTE$1, text, next)) {
			const [, key = "", double, single = ""] = one.found;
			if (all.has(key)) refuse$1("broken");
			all.set(key, plain$4((double ?? single).replace(/[\t\n\r]/g, " ")));
			next = one.end;
		}
		const close = here(CLOSE, text, next) ?? refuse$1("broken");
		count += 1;
		if (root && !open.length) refuse$1("broken");
		if (count > MOST$5.elements || open.length >= MOST$5.depth) refuse$1("too-much");
		const above = open.at(-1)?.element ?? null;
		const top = {
			tag,
			element: null,
			sheet: false,
			spaces: new Map([...all].filter(([key]) => /^xmlns(?::|$)/.test(key)).map(([key, space]) => [key.slice(6), space]))
		};
		open.push(top);
		const [prefix, name] = split(tag);
		const own = spaceOf(prefix) === SVG;
		const given = /* @__PURE__ */ new Map();
		for (const [key, value] of all) {
			const [before, local] = split(key);
			if (before === "") given.set(local, value);
			else if (before !== "xmlns" && spaceOf(before) === XLINK && local === "href" && !all.has("href")) given.set(local, value);
		}
		if (!root && !(own && name === "svg")) refuse$1("not-svg");
		top.sheet = own && name === "style";
		if (!root || own && above && ELEMENTS.has(name) && fits(name, above.name)) {
			top.element = {
				name,
				given,
				values: /* @__PURE__ */ new Map(),
				children: [],
				parent: above,
				targets: /* @__PURE__ */ new Map()
			};
			above?.children.push(top.element);
			root ??= top.element;
		}
		if (close.found[1] === "/") open.pop();
		return close.end;
	};
	let at = 0;
	while (at < text.length) {
		const next = text.indexOf("<", at);
		const until = next < 0 ? text.length : next;
		if (until > at) say(plain$4(text.slice(at, until)));
		if (next < 0) break;
		if (text.startsWith("<!--", next)) at = past("-->", next + 4);
		else if (text.startsWith("<?", next)) at = past("?>", next + 2);
		else if (text.startsWith("<![CDATA[", next)) {
			if (!open.length) outside();
			at = past("]]>", next + 9);
			say(text.slice(next + 9, at - 3));
		} else if (text.startsWith("<!", next)) refuse$1("dtd");
		else if (text.startsWith("</", next)) {
			const { found, end } = here(END$2, text, next) ?? refuse$1("broken");
			if (open.pop()?.tag !== found[1]) refuse$1("broken");
			at = end;
		} else at = start(next);
	}
	if (!root) return refuse$1("not-svg");
	return open.length ? refuse$1("broken") : {
		root,
		styles
	};
}
var within = (element) => [element, ...element.children.flatMap(within)];
var accepted = (form, raw, most = MOST$5.value) => form && raw.length <= most ? form(raw.replace(/\s+/g, " ").trim()) : null;
function looksIn(style, at) {
	const looks = /* @__PURE__ */ new Map();
	for (const line of style.split(";")) {
		const colon = line.indexOf(":");
		if (colon < 0) continue;
		const look = line.slice(0, colon).trim().toLowerCase();
		const value = accepted(LOOKS.get(look), line.slice(colon + 1));
		if (value !== null) looks.set(look, {
			at,
			value
		});
	}
	return looks;
}
var classesOf = ({ given }) => (given.get("class") ?? "").slice(0, MOST$5.value).split(/\s+/).filter(Boolean);
function classesIn(styles, used, count) {
	const classes = /* @__PURE__ */ new Map();
	const sheet = styles.split("*/").map((piece) => piece.split("/*", 1)[0]).join(" ");
	let level = 0;
	for (const [at, piece] of sheet.split("}").entries()) {
		const parts = piece.split("{");
		const names = level === 0 && parts.length === 2 ? parts[0].slice(parts[0].lastIndexOf(";") + 1).split(",").map((name) => name.trim()) : [];
		const meant = new Set(names.filter((name) => name.startsWith(".") && used.has(name.slice(1))));
		if (meant.size) {
			const looks = looksIn(parts[1], at);
			count(meant.size * looks.size);
			for (const name of meant) {
				const known = classes.get(name.slice(1)) ?? /* @__PURE__ */ new Map();
				for (const [look, said] of looks) known.set(look, said);
				classes.set(name.slice(1), known);
			}
		}
		level = Math.max(0, level + parts.length - 2);
	}
	return classes;
}
function settle(all, styles) {
	let sum = 0;
	const count = (looks) => {
		sum += looks;
		if (sum > MOST$5.looks) refuse$1("too-much");
	};
	const named = all.map(classesOf);
	const classes = classesIn(styles, new Set(named.flat()), count);
	for (const [at, element] of all.entries()) {
		const { name, given, values } = element;
		const own = ELEMENTS.get(name);
		for (const [key, raw] of given) {
			const long = own.has(key) && (key === "d" || key === "points");
			if (long && raw.length > MOST$5.path) refuse$1("too-much");
			const value = accepted(own.get(key) ?? LOOKS.get(key), raw, long ? MOST$5.path : MOST$5.value);
			if (value !== null) values.set(key, value);
		}
		const looks = /* @__PURE__ */ new Map();
		for (const one of named[at]) {
			const said = classes.get(one);
			if (!said) continue;
			count(said.size);
			for (const [look, value] of said) if (value.at >= (looks.get(look)?.at ?? 0)) looks.set(look, value);
		}
		for (const [look, { value }] of [...looks, ...looksIn(given.get("style") ?? "", 0)]) values.set(look, value);
	}
	for (const element of all) element.children = element.children.filter(({ name, values }) => (NEEDS.get(name) ?? []).every((key) => values.has(key)));
}
function connect(all) {
	const named = /* @__PURE__ */ new Map();
	for (const element of all) {
		const id = element.given.get("id");
		if (id !== void 0 && !named.has(id)) named.set(id, element);
	}
	for (const { values, targets } of all) for (const [key, value] of values) {
		const target = typeof value === "string" ? void 0 : named.get(value.id);
		if (target && value.kinds.has(target.name)) targets.set(key, target);
	}
}
function reachOf(element, level = 0) {
	const { name, values, targets, children } = element;
	if (element.busy || level + (element.reach?.deep ?? 1) > MOST$5.reach) refuse$1("too-much");
	if (element.reach) return element.reach;
	element.busy = true;
	const long = values.get("d") ?? values.get("points");
	const reach = {
		size: 1,
		copies: 0,
		letters: typeof long === "string" ? long.length : 0,
		stops: 0,
		deep: 1,
		stays: name !== "g" && name !== "defs" && (name !== "use" || targets.has("href"))
	};
	for (const child of children) {
		const { size, copies, letters, stops, deep, stays } = reachOf(child, level + 1);
		if (!stays) continue;
		reach.stays = true;
		reach.deep = Math.max(reach.deep, deep + 1);
		reach.size += size;
		reach.copies += copies;
		reach.letters += letters;
		reach.stops += stops;
	}
	for (const [key, target] of targets) {
		if (GRADIENTS.has(target.name) && !GRADIENTS.has(name)) {
			reach.stops += reachOf(target).size;
			continue;
		}
		const { size, copies, letters, stops, deep, stays } = reachOf(target, level + 1);
		if (name === "use" && key === "href") reach.stays = stays;
		reach.deep = Math.max(reach.deep, deep + 1);
		reach.size += size;
		reach.copies += size + copies;
		reach.letters += letters;
		reach.stops += stops;
	}
	delete element.busy;
	return element.reach = reach;
}
var stays = (element) => reachOf(element).stays;
var textOf$3 = ({ values }, key) => {
	const value = values.get(key);
	return typeof value === "string" ? value : void 0;
};
function pieceOf(dash) {
	if (dash === void 0 || dash === "none") return Infinity;
	if (dash.includes("%")) return 0;
	const pieces = dash.split(/[ ,]+/).map((piece) => inPixels(piece, 0));
	return pieces.reduce((sum, piece) => sum + piece) / pieces.length || Infinity;
}
function linedIn(element, before) {
	const line = element.values.get("stroke");
	return {
		lined: line === void 0 || line === "inherit" ? before.lined : said(element, "stroke", line) !== "none",
		wide: textOf$3(element, "stroke-width") ?? before.wide,
		piece: Math.min(before.piece, element.piece ??= pieceOf(textOf$3(element, "stroke-dasharray")))
	};
}
var NO_LINE = {
	lined: false,
	wide: "1",
	piece: Infinity
};
var linedAt = (element) => element ? element.lined ??= linedIn(element, linedAt(element.parent)) : NO_LINE;
var VIEWS = /* @__PURE__ */ new Set(["svg", "symbol"]);
function moved(element, above) {
	const growth = element.growth ??= growthOf(textOf$3(element, "transform") ?? "") ?? 1;
	const sure = !VIEWS.has(element.name) && element.name !== "mask";
	return {
		...above,
		...linedIn(element, above),
		scale: above.scale * (sure ? growth : Math.max(1, growth))
	};
}
function insideOf$1(element, place, by) {
	if (!VIEWS.has(element.name) || !element.parent) return place;
	const { view, scale } = place;
	const [width, height] = ["width", "height"].map((key) => {
		const size = inPixels((by && textOf$3(by, key)) ?? textOf$3(element, key) ?? "100%", view);
		return size < 0 ? view : size;
	});
	const box = textOf$3(element, "viewBox")?.split(" ").map(Number);
	if (!box) return {
		...place,
		view: Math.max(width, height)
	};
	const [across, down] = [width / box[2], height / box[3]];
	const whole = !/none|slice/.test(textOf$3(element, "preserveAspectRatio") ?? "");
	return {
		...place,
		view: Math.max(box[2], box[3]),
		scale: scale * (whole ? Math.min(across, down) : Math.max(across, down))
	};
}
function linesOf$1(root, side) {
	const lines = {
		far: 0,
		edges: 0,
		pieces: 0
	};
	const add = (element, above, by) => {
		const { name, values, targets, children } = element;
		const place = moved(element, above);
		const { view, scale, lined, wide, piece } = place;
		if (SHAPES$1.has(name)) {
			const line = element.line ?? shapeLine(name, (key) => textOf$3(element, key), view);
			if (values.has("d") || values.has("points")) element.line = line;
			const far = Math.min(line.length * scale, line.parts * SEEN$1);
			if (!(far <= MOST$5.line)) refuse$1("too-much");
			lines.far += far;
			if (lined) {
				const still = textOf$3(element, "vector-effect") === "non-scaling-stroke";
				const edge = Math.min(1, inPixels(wide, view) * (still ? 1 / SMALL : scale));
				lines.edges += line.parts * edge;
				if (piece < Infinity) lines.pieces += line.length / piece * (still ? scale * SCREEN : 1) * Math.max(1, 4 * edge);
			}
		}
		const inside = insideOf$1(element, place, by);
		const copied = name === "use" ? targets.get("href") : void 0;
		if (copied) add(copied, inside, element);
		else for (const child of children) if (!STORED.has(child.name) && stays(child)) add(child, inside);
		for (const [key, units] of [["mask", "maskContentUnits"], ["clip-path", "clipPathUnits"]]) {
			const target = targets.get(key);
			if (target) add(target, {
				...linedAt(target.parent),
				view,
				scale: textOf$3(target, units) === "objectBoundingBox" ? scale * view : scale
			});
		}
	};
	add(root, {
		...NO_LINE,
		view: side,
		scale: 1 / side
	});
	return lines;
}
function said({ targets }, key, value) {
	if (typeof value === "string") return value;
	const target = targets.get(key);
	if (!target) return value.or === "" ? "none" : value.or;
	return value.url ? `url(#${target.id})${value.or ? ` ${value.or}` : ""}` : `#${target.id}`;
}
function seen(element, filled, lined) {
	const { name, values, targets, children } = element;
	if (values.get("display") === "none") return false;
	const painted = (key, before) => {
		const value = values.get(key);
		return value === void 0 || value === "inherit" ? before : ![
			"none",
			"transparent",
			null
		].includes(said(element, key, value));
	};
	const [fill, line] = [painted("fill", filled), painted("stroke", lined)];
	if (SHAPES$1.has(name)) return fill || line;
	const copied = name === "use" ? targets.get("href") : void 0;
	return copied ? seen(copied, fill, line) : children.some((child) => !STORED.has(child.name) && stays(child) && seen(child, fill, line));
}
function write(element, first = "") {
	const { name, values, children, id } = element;
	const attributes = [...values].flatMap(([key, value]) => {
		const text = said(element, key, value);
		return text === null ? [] : [` ${key}="${text}"`];
	}).join("");
	const inside = children.filter(stays).map((child) => write(child)).join("");
	return `<${name}${first}${id ? ` id="${id}"` : ""}${attributes}${inside ? `>${inside}</${name}>` : "/>"}`;
}
var size = like(`${NUMBER$3}(?:px)?`);
function openingOf({ values }) {
	const own = values.get("viewBox");
	if (typeof own === "string") return own;
	const [width, height] = ["width", "height"].map((key) => {
		const value = values.get(key);
		return typeof value === "string" && size(value) !== null ? parseFloat(value) : NaN;
	});
	return view(`0 0 ${width} ${height}`) ?? refuse$1("no-viewbox");
}
function readSvg(text) {
	try {
		if (text.length > FILE_LIMITS.icon || new TextEncoder().encode(text).length > FILE_LIMITS.icon) refuse$1("too-big");
		if (NO_LETTER.test(text)) refuse$1("broken");
		const { root, styles } = parse(text.replace(/^\ufeff/, ""));
		settle(within(root), styles);
		const viewBox = openingOf(root);
		root.values.set("viewBox", viewBox);
		const all = within(root);
		connect(all);
		for (const element of all) reachOf(element);
		const { copies, letters, stops } = reachOf(root);
		if (copies > MOST$5.copies || letters > MOST$5.drawn || stops > MOST$5.stops) refuse$1("too-much");
		const [, , width, height] = viewBox.split(" ").map(Number);
		const { far, edges, pieces } = linesOf$1(root, Math.max(width, height));
		if (far > MOST$5.far || !(edges <= MOST$5.edges)) refuse$1("too-much");
		if (!(pieces <= MOST$5.pieces)) for (const { values } of all) values.delete("stroke-dasharray");
		if (!seen(root, true, false)) refuse$1("empty");
		const pointed = new Set(all.filter(stays).flatMap(({ targets }) => [...targets.values()]));
		all.filter((element) => pointed.has(element)).forEach((element, at) => {
			element.id = `i${at + 1}`;
		});
		const svg = write(root, ` xmlns="${SVG}"`);
		if (svg.length > FILE_LIMITS.icon) refuse$1("too-big");
		return {
			ok: true,
			svg,
			viewBox: viewBox.split(" ").map(Number)
		};
	} catch (error) {
		if (error instanceof Refused) return {
			ok: false,
			why: error.why
		};
		throw error;
	}
}
function cleanSvg(text) {
	const read = readSvg(text);
	return read.ok ? read.svg : null;
}
// src/files/palette.ts
var SHADES = 128;
var MOST$4 = 4;
var ALIKE = 20;
var labOf = (argb) => labFromArgb(argb);
var apart = (one, other) => (one[0] - other[0]) ** 2 + (one[1] - other[1]) ** 2 + (one[2] - other[2]) ** 2;
function nearest$1(list, lab) {
	let [best, least] = [void 0, Infinity];
	for (const one of list) {
		const far = apart(one.lab, lab);
		if (far < least) [best, least] = [one, far];
	}
	return best;
}
function seenIn({ data }) {
	const [points, each] = [[], /* @__PURE__ */ new Map()];
	for (let at = 0; at < data.length; at += 4) {
		const solid = data[at + 3];
		if (solid < 26) continue;
		const point = argbFromRgb(data[at], data[at + 1], data[at + 2]);
		points.push(point);
		each.set(point, (each.get(point) ?? 0) + solid);
	}
	return {
		points,
		each
	};
}
var shadesIn = ({ points }) => new QuantizerWu().quantize(points, SHADES).map((argb) => ({
	argb,
	lab: labOf(argb),
	count: 0
}));
function counted(shades, { each }) {
	for (const [point, count] of each) nearest$1(shades, labOf(point)).count += count;
	return shades.filter(({ count }) => count > 0);
}
var hex = (argb) => hexFromArgb(argb).toLowerCase();
function* mainColoursInPieces(pixels) {
	const seen = seenIn(pixels);
	yield;
	const shades = shadesIn(seen);
	yield;
	const colours = [];
	for (const { argb, lab, count } of counted(shades, seen).sort((one, other) => other.count - one.count)) {
		const near = nearest$1(colours, lab);
		if (near && apart(near.lab, lab) <= ALIKE ** 2) near.count += count;
		else colours.push({
			argb,
			lab,
			count
		});
	}
	yield;
	const sum = (of) => [...seen.each].reduce((so, [point, count]) => so + of(point) * count, 0);
	const all = Math.max(1, sum(() => 1));
	const mean = (shift) => Math.round(sum((point) => point >> shift & 255) / all);
	return {
		colours: colours.sort((one, other) => other.count - one.count).slice(0, MOST$4).map(({ argb }) => hex(argb)),
		average: hex(argbFromRgb(mean(16), mean(8), mean(0)))
	};
}
function mainColours(pixels) {
	const work = mainColoursInPieces(pixels);
	for (;;) {
		const next = work.next();
		if (next.done) return next.value;
	}
}
// src/files/svg-colours.ts
var BLACK$1 = {
	r: 0,
	g: 0,
	b: 0,
	a: 1
};
var NAMING = {
	fill: "fill-opacity",
	stroke: "stroke-opacity",
	"stop-color": "stop-opacity",
	color: ""
};
var partOf = (text = "1") => Math.min(1, Math.max(0, parseFloat(text) / (text.endsWith("%") ? 100 : 1)));
function named(svg) {
	const letters = svg.includes(" color=\"") ? [] : [BLACK$1];
	const found = [...svg.matchAll(/<[^>]*>/g)].flatMap(([element]) => {
		const says = new Map([...element.matchAll(/ ([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));
		return Object.entries(NAMING).flatMap(([name, solid]) => coloursIn$1(says.get(name) ?? "", {
			valuesOf: () => [],
			letters
		}).map((colour) => ({
			...colour,
			a: colour.a * partOf(says.get(solid)) * partOf(says.get("opacity"))
		})));
	}).filter(({ a }) => a > 0);
	const points = found.length > 0 ? found : [BLACK$1];
	return {
		data: Uint8ClampedArray.from(points.flatMap(({ r, g, b, a }) => [
			r * 255,
			g * 255,
			b * 255,
			Math.max(26, a * 255)
		].map(Math.round))),
		width: points.length,
		height: 1
	};
}
var writtenColours = (svg) => mainColours(named(svg));
// src/templates/assets.ts
var picturesIn$1 = (blocks) => blocks.flatMap(({ kind, own, children }) => [...kind === "icon" || kind === "image" ? assetsIn(own["src"] ?? "") : [], ...picturesIn$1(children)]);
// src/recognition/table.ts
var ALARM_DANGER = [
	"alarm_smoke",
	"alarm_co",
	"alarm_co2",
	"alarm_fire",
	"alarm_heat",
	"alarm_water",
	"alarm_burglar",
	"alarm_tamper",
	"alarm_generic",
	"alarm_battery"
];
var ALARM_ACTIVITY = [
	"alarm_motion",
	"alarm_contact",
	"alarm_vibration",
	"alarm_occupancy",
	"alarm_presence",
	"presence"
];
[...ALARM_DANGER, ...ALARM_ACTIVITY];
// src/ui/icons/library.ts
var ICON_LIBRARY = [
	{
		group: "rooms",
		icons: [
			{
				name: "home",
				nl: "huis thuis",
				en: "house home"
			},
			{
				name: "weekend",
				nl: "woonkamer bank zitkamer",
				en: "living room sofa couch lounge"
			},
			{
				name: "bed",
				nl: "slaapkamer bed",
				en: "bedroom bed"
			},
			{
				name: "kitchen",
				nl: "keuken koelkast",
				en: "kitchen fridge"
			},
			{
				name: "bathtub",
				nl: "badkamer bad",
				en: "bathroom bath"
			},
			{
				name: "shower",
				nl: "douche badkamer",
				en: "shower bathroom"
			},
			{
				name: "countertops",
				nl: "keuken aanrecht",
				en: "kitchen countertop"
			},
			{
				name: "garage",
				nl: "garage schuur",
				en: "garage shed"
			},
			{
				name: "deck",
				nl: "terras buiten veranda",
				en: "deck terrace outside veranda"
			},
			{
				name: "yard",
				nl: "tuin buiten",
				en: "garden yard outside"
			},
			{
				name: "roofing",
				nl: "dak zolder",
				en: "roof attic loft"
			},
			{
				name: "stairs",
				nl: "trap",
				en: "stairs"
			},
			{
				name: "door_front",
				nl: "deur voordeur hal",
				en: "door front door hall"
			},
			{
				name: "meeting_room",
				nl: "kamer kantoor",
				en: "room office study"
			},
			{
				name: "chair",
				nl: "stoel zithoek",
				en: "chair seating"
			},
			{
				name: "table_restaurant",
				nl: "tafel eettafel",
				en: "table dining table"
			},
			{
				name: "cottage",
				nl: "huisje",
				en: "cottage"
			},
			{
				name: "cabin",
				nl: "hut chalet",
				en: "cabin chalet lodge"
			},
			{
				name: "camping",
				nl: "camping tent",
				en: "camping tent campsite"
			},
			{
				name: "rv_hookup",
				nl: "camper caravan aansluiting",
				en: "camper caravan hookup motorhome"
			},
			{
				name: "airport_shuttle",
				nl: "busje camper",
				en: "van camper minibus"
			},
			{
				name: "directions_car",
				nl: "auto",
				en: "car"
			},
			{
				name: "sailing",
				nl: "boot zeilen",
				en: "boat sailing"
			},
			{
				name: "anchor",
				nl: "anker boot haven",
				en: "anchor boat harbour"
			}
		]
	},
	{
		group: "power",
		icons: [
			{
				name: "lightbulb",
				nl: "lamp licht",
				en: "lamp light bulb"
			},
			{
				name: "emoji_objects",
				nl: "lamp idee",
				en: "lamp light idea"
			},
			{
				name: "floor_lamp",
				nl: "staande lamp vloerlamp",
				en: "floor lamp standing lamp"
			},
			{
				name: "table_lamp",
				nl: "tafellamp bureaulamp",
				en: "table lamp desk lamp"
			},
			{
				name: "wall_lamp",
				nl: "wandlamp",
				en: "wall lamp sconce"
			},
			{
				name: "light_group",
				nl: "lampen groep",
				en: "lights lamps group"
			},
			{
				name: "highlight",
				nl: "spot schijnwerper",
				en: "spotlight floodlight"
			},
			{
				name: "power",
				nl: "stekker stopcontact",
				en: "plug socket"
			},
			{
				name: "outlet",
				nl: "stopcontact",
				en: "socket outlet"
			},
			{
				name: "electrical_services",
				nl: "elektra omvormer",
				en: "electrics inverter"
			},
			{
				name: "bolt",
				nl: "stroom energie bliksem",
				en: "electricity power energy lightning"
			},
			{
				name: "power_settings_new",
				nl: "aan uit",
				en: "on off"
			},
			{
				name: "toggle_on",
				nl: "schakelaar",
				en: "switch"
			},
			{
				name: "battery_full",
				nl: "accu batterij vol",
				en: "battery full"
			},
			{
				name: "battery_5_bar",
				nl: "accu batterij",
				en: "battery"
			},
			{
				name: "solar_power",
				nl: "zon zonnepaneel",
				en: "sun solar panel"
			},
			{
				name: "ev_station",
				nl: "laadpaal auto laden",
				en: "charging station car charging"
			},
			{
				name: "charger",
				nl: "lader opladen",
				en: "charger charging"
			},
			{
				name: "electric_meter",
				nl: "meter verbruik",
				en: "meter consumption"
			}
		]
	},
	{
		group: "climate",
		icons: [
			{
				name: "thermostat",
				nl: "temperatuur thermostaat",
				en: "temperature thermostat"
			},
			{
				name: "device_thermostat",
				nl: "temperatuur",
				en: "temperature thermometer"
			},
			{
				name: "ac_unit",
				nl: "airco koelen sneeuw",
				en: "air conditioning cooling snow"
			},
			{
				name: "mode_fan",
				nl: "ventilator",
				en: "fan ventilator"
			},
			{
				name: "heat",
				nl: "verwarming warmte",
				en: "heating warmth"
			},
			{
				name: "local_fire_department",
				nl: "kachel vuur",
				en: "stove fire"
			},
			{
				name: "air",
				nl: "lucht wind ventilatie",
				en: "air wind ventilation"
			},
			{
				name: "humidity_percentage",
				nl: "vocht luchtvochtigheid",
				en: "humidity moisture"
			},
			{
				name: "water_drop",
				nl: "water druppel",
				en: "water drop"
			},
			{
				name: "water",
				nl: "water golven",
				en: "water waves"
			},
			{
				name: "waves",
				nl: "golven",
				en: "waves"
			},
			{
				name: "water_heater",
				nl: "boiler geiser warm water",
				en: "boiler geyser hot water heater"
			},
			{
				name: "water_pump",
				nl: "waterpomp pomp",
				en: "water pump"
			},
			{
				name: "faucet",
				nl: "kraan",
				en: "tap faucet"
			},
			{
				name: "propane_tank",
				nl: "gas gasfles propaan",
				en: "gas gas bottle propane"
			},
			{
				name: "gas_meter",
				nl: "gasmeter",
				en: "gas meter"
			},
			{
				name: "oil_barrel",
				nl: "vat tank diesel",
				en: "barrel tank diesel"
			}
		]
	},
	{
		group: "security",
		icons: [
			{
				name: "shield",
				nl: "beveiliging alarm",
				en: "security alarm"
			},
			{
				name: "lock",
				nl: "slot dicht",
				en: "lock locked"
			},
			{
				name: "lock_open",
				nl: "slot open",
				en: "lock unlocked open"
			},
			{
				name: "sensor_door",
				nl: "deursensor",
				en: "door sensor"
			},
			{
				name: "blinds",
				nl: "rolgordijn jaloezie",
				en: "blinds"
			},
			{
				name: "curtains",
				nl: "gordijn",
				en: "curtain"
			},
			{
				name: "roller_shades",
				nl: "zonwering",
				en: "awning shade"
			},
			{
				name: "garage_home",
				nl: "garagedeur",
				en: "garage door"
			},
			{
				name: "sensor_window",
				nl: "raamsensor raam",
				en: "window sensor"
			},
			{
				name: "sensors",
				nl: "sensor",
				en: "sensor"
			},
			{
				name: "motion_sensor_active",
				nl: "beweging bewegingssensor",
				en: "motion motion sensor movement"
			},
			{
				name: "videocam",
				nl: "camera",
				en: "camera"
			},
			{
				name: "doorbell",
				nl: "deurbel bel",
				en: "doorbell bell"
			},
			{
				name: "notifications",
				nl: "melding bel",
				en: "notification bell"
			},
			{
				name: "warning",
				nl: "waarschuwing",
				en: "warning"
			},
			{
				name: "detector_smoke",
				nl: "rookmelder rook",
				en: "smoke detector smoke alarm"
			},
			{
				name: "detector_alarm",
				nl: "melder alarm co",
				en: "detector alarm co"
			},
			{
				name: "person",
				nl: "persoon iemand aanwezig",
				en: "person someone present"
			},
			{
				name: "group",
				nl: "mensen gezin",
				en: "people family"
			},
			{
				name: "family_restroom",
				nl: "gezin familie",
				en: "family"
			},
			{
				name: "pets",
				nl: "huisdier hond kat",
				en: "pet dog cat"
			}
		]
	},
	{
		group: "media",
		icons: [
			{
				name: "tv",
				nl: "tv televisie",
				en: "tv television"
			},
			{
				name: "live_tv",
				nl: "tv livestream",
				en: "tv livestream"
			},
			{
				name: "speaker",
				nl: "speaker luidspreker",
				en: "speaker loudspeaker"
			},
			{
				name: "music_note",
				nl: "muziek",
				en: "music"
			},
			{
				name: "radio",
				nl: "radio",
				en: "radio"
			},
			{
				name: "router",
				nl: "router modem",
				en: "router modem"
			},
			{
				name: "wifi",
				nl: "wifi internet",
				en: "wifi internet"
			},
			{
				name: "satellite_alt",
				nl: "satelliet starlink",
				en: "satellite starlink"
			},
			{
				name: "cell_tower",
				nl: "mast 4g 5g",
				en: "mast tower 4g 5g"
			},
			{
				name: "lan",
				nl: "netwerk",
				en: "network"
			},
			{
				name: "devices",
				nl: "apparaten",
				en: "devices"
			},
			{
				name: "computer",
				nl: "computer laptop",
				en: "computer laptop"
			},
			{
				name: "mobile",
				nl: "telefoon",
				en: "phone mobile"
			}
		]
	},
	{
		group: "outdoor",
		icons: [
			{
				name: "park",
				nl: "park boom",
				en: "park tree"
			},
			{
				name: "forest",
				nl: "bos",
				en: "forest woods"
			},
			{
				name: "grass",
				nl: "gras",
				en: "grass lawn"
			},
			{
				name: "sunny",
				nl: "zon zonnig",
				en: "sun sunny"
			},
			{
				name: "partly_cloudy_day",
				nl: "bewolkt",
				en: "cloudy"
			},
			{
				name: "rainy",
				nl: "regen",
				en: "rain"
			},
			{
				name: "umbrella",
				nl: "paraplu luifel",
				en: "umbrella awning"
			},
			{
				name: "beach_access",
				nl: "strand parasol",
				en: "beach parasol"
			},
			{
				name: "local_gas_station",
				nl: "tankstation brandstof",
				en: "petrol station fuel"
			},
			{
				name: "navigation",
				nl: "navigatie route",
				en: "navigation route"
			},
			{
				name: "explore",
				nl: "kompas",
				en: "compass"
			},
			{
				name: "map",
				nl: "kaart",
				en: "map"
			}
		]
	},
	{
		group: "other",
		icons: [
			{
				name: "view_agenda",
				nl: "sectie",
				en: "section"
			},
			{
				name: "dashboard",
				nl: "overzicht dashboard",
				en: "overview dashboard"
			},
			{
				name: "category",
				nl: "overig",
				en: "other"
			},
			{
				name: "widgets",
				nl: "onderdelen",
				en: "widgets parts"
			},
			{
				name: "star",
				nl: "ster favoriet",
				en: "star favourite"
			},
			{
				name: "favorite",
				nl: "hart favoriet",
				en: "heart favourite"
			},
			{
				name: "schedule",
				nl: "tijd klok",
				en: "time clock"
			},
			{
				name: "alarm",
				nl: "wekker",
				en: "alarm clock"
			},
			{
				name: "calendar_month",
				nl: "kalender",
				en: "calendar"
			},
			{
				name: "local_cafe",
				nl: "koffie",
				en: "coffee cafe"
			},
			{
				name: "coffee_maker",
				nl: "koffiezetter",
				en: "coffee maker"
			},
			{
				name: "microwave",
				nl: "magnetron",
				en: "microwave"
			},
			{
				name: "blender",
				nl: "blender",
				en: "blender"
			},
			{
				name: "local_laundry_service",
				nl: "wasmachine was",
				en: "washing machine laundry"
			},
			{
				name: "spa",
				nl: "spa ontspannen",
				en: "spa relax"
			},
			{
				name: "fitness_center",
				nl: "sport fitness",
				en: "sport fitness gym"
			},
			{
				name: "play_circle",
				nl: "flow afspelen",
				en: "flow play"
			},
			{
				name: "tune",
				nl: "instellingen",
				en: "settings"
			}
		]
	}
];
var NAMES = new Set(ICON_LIBRARY.flatMap((g) => g.icons.map((icon) => icon.name)));
function isLibraryIcon(name) {
	return NAMES.has(name);
}
// src/value-text/format.ts
var VALUE_FORMATS = [
	"number",
	"unit",
	"full",
	"age",
	"upper",
	"lower",
	"0",
	"1",
	"2",
	"3"
];
var GROUPS = {
	number: "part",
	unit: "part",
	full: "precision",
	0: "precision",
	1: "precision",
	2: "precision",
	3: "precision",
	upper: "letters",
	lower: "letters",
	age: "age"
};
function together$1(a, b) {
	const [one, other] = [GROUPS[a], GROUPS[b]];
	return one !== other && (one !== "age" && other !== "age" || one === "letters" || other === "letters");
}
function formatClash(formats) {
	for (const [at, second] of formats.entries()) {
		const first = formats.slice(0, at).find((format) => !together$1(format, second));
		if (first !== void 0) return [first, second];
	}
	return null;
}
var UNITS = [
	"°[CF]?",
	"[mkMG]?(?:Wh?|VAh?|varh?|Ah?|V|J|Hz|bar|Pa)",
	"hPa",
	"psi",
	"[kMGT]?(?:B|bit|bps)",
	"dBm?",
	"K",
	"[mck]?m[²³]?",
	"[mcd]?[lL]",
	"[mkµμ]?g",
	"l[xm]",
	"pp[mb]",
	"min",
	"m?s",
	"h",
	"kn"
].join("|");
new RegExp(`\\d\\s?(?:${UNITS})(?:/(?:${UNITS}))?(?![\\p{L}\\p{N}/])`, "gu");
// src/value-text/parse.ts
var { values: MAX_VALUES$1, choices: MAX_CHOICES, depth: MAX_DEPTH } = VALUE_TEXT_LIMITS;
var TOKEN = /([()])|([<>=!]+)|["“”„]([^"“”„]*)["“”„]|(["“”„].*|[^\s()<>=!"“”„]+)/gsu;
var NUMBER$2 = /^[-−+]?\d+(?:[.,]\d+)?$/;
var numberOf$3 = (typed) => Number(typed.replace("−", "-").replace(",", "."));
var COMPARISONS = [
	"=",
	"!=",
	"<",
	"<=",
	">",
	">="
];
var NO_NAMES = /* @__PURE__ */ new Set([
	"and",
	"or",
	"not",
	"true",
	"false"
]);
function tokensOf$1(text, from) {
	return [...text.matchAll(TOKEN)].map((found) => {
		const [whole, bracket, sign, quoted] = found;
		const at = {
			from: from + found.index,
			to: from + found.index + whole.length
		};
		if (quoted !== void 0) return {
			kind: "quoted",
			text: quoted,
			at
		};
		return {
			kind: bracket ? "bracket" : sign ? "sign" : "word",
			text: whole,
			at
		};
	});
}
var isWord = (token, word) => token?.kind === "word" && token.text === word;
var isBracket = (token, bracket) => token?.kind === "bracket" && token.text === bracket;
var isName = (token) => token.kind === "word" && !NO_NAMES.has(token.text) && !NUMBER$2.test(token.text) && !/^["“”„]/.test(token.text);
function constantOf(token) {
	if (token.kind === "quoted") return token.text;
	if (token.kind !== "word") return null;
	if (token.text === "true" || token.text === "false") return token.text === "true";
	return NUMBER$2.test(token.text) ? numberOf$3(token.text) : null;
}
function readCondition(text, from, tag, names) {
	const tokens = tokensOf$1(text, from);
	let next = 0;
	let parts = 0;
	let error = null;
	const stop = (code, token, more = { word: token.text }) => {
		error = {
			code,
			at: token.at,
			...more
		};
		return null;
	};
	function joined(op, deep) {
		const of = [];
		for (;;) {
			const part = op === "or" ? joined("and", deep) : single(deep);
			if (!part) return null;
			of.push(part);
			if (!isWord(tokens[next], op)) break;
			next += 1;
		}
		return of.length === 1 ? of[0] : {
			op,
			of,
			at: {
				from: of[0].at.from,
				to: of.at(-1).at.to
			}
		};
	}
	function single(deep) {
		const token = tokens[next];
		if (!token) return stop("condition", tokens.at(-1));
		const bracket = isBracket(token, "(");
		if (!bracket && !isWord(token, "not")) return comparison(token);
		if (deep >= MAX_DEPTH) return stop("too-deep", token, { max: MAX_DEPTH });
		next += 1;
		if (!bracket) {
			const of = single(deep + 1);
			return of && {
				op: "not",
				of,
				at: {
					from: token.at.from,
					to: of.at.to
				}
			};
		}
		const inside = joined("or", deep + 1);
		if (inside && !isBracket(tokens[next], ")")) return stop("condition", tokens[next] ?? token);
		next += 1;
		return inside;
	}
	function comparison(token) {
		if (!isName(token)) return stop("condition", token);
		parts += 1;
		if (parts > MAX_CHOICES) return stop("too-many-choices", token, { max: MAX_CHOICES });
		const { text: name, at } = token;
		names.push({
			name,
			use: "condition",
			at
		});
		const sign = tokens[next + 1];
		if (sign?.kind !== "sign") {
			next += 1;
			return {
				op: "is",
				name,
				at
			};
		}
		const op = COMPARISONS.find((one) => one === sign.text);
		const right = tokens[next + 2];
		if (!op || !right) return stop("condition", sign);
		const to = constantOf(right);
		if (/[<>]/.test(op) && typeof to !== "number" && (right.kind === "word" || right.kind === "quoted")) return stop("not-number", right, {});
		if (to === null) return stop("condition", right);
		next += 3;
		return {
			op,
			name,
			to,
			at: {
				from: at.from,
				to: right.at.to
			}
		};
	}
	if (tokens.length === 0) return {
		code: "no-condition",
		at: tag
	};
	const condition = joined("or", 0);
	if (condition && next < tokens.length) stop("condition", tokens[next]);
	return error ?? condition;
}
var isError = (read) => "code" in read;
function readValue$1(inside, from, tag, names) {
	let start = from;
	const [name, ...typed] = inside.split(":").map((piece) => {
		const word = piece.trim();
		const wordAt = start + piece.length - piece.trimStart().length;
		const at = {
			from: wordAt,
			to: wordAt + word.length
		};
		const colon = start - 1;
		start += piece.length + 1;
		return {
			word,
			at,
			whole: {
				from: colon,
				to: Math.max(at.to, colon + 1)
			}
		};
	});
	if (!name?.word) return {
		code: "empty",
		at: tag
	};
	const formats = [];
	for (const { word, whole } of typed) {
		const format = VALUE_FORMATS.find((known) => known === word);
		if (!format) return {
			code: "format",
			at: whole,
			word: `:${word}`
		};
		formats.push(format);
	}
	const clash = formatClash(formats);
	if (clash) return {
		code: "formats",
		at: {
			from: typed[0].whole.from,
			to: typed.at(-1).whole.to
		},
		word: `:${clash[0]}`,
		other: `:${clash[1]}`
	};
	names.push({
		name: name.word,
		use: "value",
		at: name.at
	});
	return {
		type: "value",
		name: name.word,
		formats,
		at: tag
	};
}
var BRACE = /[{}]/g;
function nextBrace(text, from) {
	BRACE.lastIndex = from;
	return BRACE.exec(text)?.index ?? text.length;
}
var CHOICE_WORD = /^\s*(if|elif|else|end)(?![\w.])/;
function tagsOf(text) {
	const tags = [];
	for (let from = nextBrace(text, 0); from < text.length;) {
		const brace = text[from];
		let to = from + 1;
		if (text[to] === brace) to += 1;
		else if (brace === "{") {
			const close = nextBrace(text, to);
			const closed = text[close] === "}";
			to = closed ? close + 1 : close;
			tags.push({
				from,
				to,
				closed
			});
		}
		from = nextBrace(text, to);
	}
	return tags;
}
function read(text) {
	const nodes = [];
	const names = [];
	const open = [];
	let into = nodes;
	let values = 0;
	let choices = 0;
	const fail = (code, at, more = {}) => ({
		ok: false,
		error: {
			code,
			at,
			...more
		}
	});
	const say = (piece, at) => {
		const last = into.at(-1);
		if (last?.type === "text") {
			last.text += piece;
			last.at.to = at.to;
		} else into.push({
			type: "text",
			text: piece,
			at
		});
	};
	for (let from = 0; from < text.length;) {
		const brace = text[from];
		if (brace !== "{" && brace !== "}") {
			const to = nextBrace(text, from);
			say(text.slice(from, to), {
				from,
				to
			});
			from = to;
			continue;
		}
		if (text[from + 1] === brace) {
			say(brace, {
				from,
				to: from + 2
			});
			from += 2;
			continue;
		}
		if (brace === "}") return fail("close", {
			from,
			to: from + 1
		});
		const close = nextBrace(text, from + 1);
		if (text[close] !== "}") return fail("open", {
			from,
			to: close
		});
		const tag = {
			from,
			to: close + 1
		};
		const inside = text.slice(from + 1, close);
		from = tag.to;
		const [begin, word] = CHOICE_WORD.exec(inside) ?? [];
		if (begin === void 0 || word === void 0) {
			values += 1;
			if (values > MAX_VALUES$1) return fail("too-many-values", tag, { max: MAX_VALUES$1 });
			const value = readValue$1(inside, tag.from + 1, tag, names);
			if ("code" in value) return {
				ok: false,
				error: value
			};
			into.push(value);
			continue;
		}
		const rest = inside.slice(begin.length);
		const restFrom = tag.from + 1 + begin.length;
		const current = open.at(-1);
		if (word === "if") {
			choices += 1;
			if (choices > MAX_CHOICES) return fail("too-many-choices", tag, { max: MAX_CHOICES });
			if (open.length >= MAX_DEPTH) return fail("too-deep", tag, { max: MAX_DEPTH });
			const when = readCondition(rest, restFrom, tag, names);
			if (isError(when)) return {
				ok: false,
				error: when
			};
			const branch = {
				when,
				then: []
			};
			const choice = {
				type: "choice",
				branches: [branch],
				at: { ...tag }
			};
			into.push(choice);
			open.push({
				choice,
				tag,
				around: into
			});
			into = branch.then;
			continue;
		}
		if (!current) return fail("stray", tag, { word: `{${word}}` });
		const { choice, around } = current;
		if (word !== "end" && choice.branches.at(-1).when === null) return fail("after-else", tag);
		if (word === "elif") {
			const when = readCondition(rest, restFrom, tag, names);
			if (isError(when)) return {
				ok: false,
				error: when
			};
			choice.branches.push({
				when,
				then: []
			});
		} else {
			const [more] = tokensOf$1(rest, restFrom);
			if (more) return fail("condition", more.at, { word: more.text });
			if (word === "else") choice.branches.push({
				when: null,
				then: []
			});
		}
		if (word === "end") {
			choice.at.to = tag.to;
			open.pop();
			into = around;
		} else into = choice.branches.at(-1).then;
	}
	if (open.length > 0) return fail("no-end", open[0].tag);
	const [only] = nodes;
	return {
		ok: true,
		nodes,
		plain: nodes.length === 0 ? "" : nodes.length === 1 && only?.type === "text" ? only.text : null,
		names
	};
}
var REMEMBERED$1 = 200;
var known = /* @__PURE__ */ new Map();
function parseValueText(text) {
	const before = known.get(text);
	if (before) return before;
	const parsed = read(text);
	const [oldest] = known.keys();
	if (known.size >= REMEMBERED$1 && oldest !== void 0) known.delete(oldest);
	known.set(text, parsed);
	return parsed;
}
// src/value-text/condition.ts
var IF = "{if ";
function readWhen(text, at = 0) {
	const moved = ({ from, to }) => ({
		from: at + Math.max(0, from - 4),
		to: at + Math.max(0, Math.min(text.length, to - 4))
	});
	const placed = (condition) => {
		switch (condition.op) {
			case "and":
			case "or": return {
				...condition,
				of: condition.of.map(placed),
				at: moved(condition.at)
			};
			case "not": return {
				...condition,
				of: placed(condition.of),
				at: moved(condition.at)
			};
			default: return {
				...condition,
				at: moved(condition.at)
			};
		}
	};
	const brace = text.search(/[{}]/);
	if (brace !== -1) return {
		ok: false,
		error: {
			code: "condition",
			at: {
				from: at + brace,
				to: at + brace + 1
			},
			word: text[brace]
		}
	};
	const parsed = parseValueText(`${IF}${text}}x{end}`);
	if (!parsed.ok) return {
		ok: false,
		error: {
			...parsed.error,
			at: moved(parsed.error.at)
		}
	};
	const [choice] = parsed.nodes;
	return {
		ok: true,
		when: placed(choice.branches[0].when),
		names: parsed.names.map((used) => ({
			...used,
			at: moved(used.at)
		}))
	};
}
// src/value-text/errors.ts
function changes(from, to) {
	let before = [];
	let row = Array.from({ length: to.length + 1 }, (_, i) => i);
	for (let i = 1; i <= from.length; i += 1) {
		const next = [i];
		for (let j = 1; j <= to.length; j += 1) {
			const same = from[i - 1] === to[j - 1];
			const swapped = i > 1 && j > 1 && from[i - 1] === to[j - 2] && from[i - 2] === to[j - 1] ? before[j - 2] + 1 : Infinity;
			next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (same ? 0 : 1), swapped);
		}
		before = row;
		row = next;
	}
	return row[to.length];
}
var SHORTEST_BEGINNING = 3;
function nearest(word, options) {
	const typed = word.toLowerCase();
	const most = Math.min(Math.max(2, Math.floor(typed.length / 3)), Math.floor(typed.length / 2));
	let best = null;
	for (const option of options) {
		const whole = option.toLowerCase();
		const far = whole === typed ? 0 : typed.length >= SHORTEST_BEGINNING && whole.startsWith(typed) ? .5 : changes(typed, whole);
		if (far <= most && (!best || far < best.far)) best = {
			option,
			far
		};
	}
	return best?.option ?? null;
}
// src/templates/block-rules.ts
var oneOf$1 = (...options) => ({
	is: "option",
	options
});
var FACE_SIZES = [
	"small",
	"wide",
	"tall",
	"large"
];
var YES_NO = ["true", "false"];
var EVERY_BLOCK = {
	of: { is: "value" },
	size: oneOf$1("s", "m", "l", "xl"),
	align: oneOf$1("start", "center", "end", "stretch"),
	colour: oneOf$1("auto", "primary", "secondary", "tertiary", "surface", "muted"),
	when: { is: "condition" },
	part: { is: "part" }
};
var GAP = oneOf$1("none", "s", "m", "l");
var JUSTIFY = oneOf$1("start", "center", "end", "between");
var RANGE = {
	min: { is: "number" },
	max: { is: "number" }
};
var BLOCKS = {
	stack: {
		inside: "blocks",
		props: {
			gap: GAP,
			justify: JUSTIFY
		}
	},
	row: {
		inside: "blocks",
		props: {
			gap: GAP,
			justify: JUSTIFY,
			wrap: { is: "yes" }
		}
	},
	grid: {
		inside: "blocks",
		props: {
			gap: GAP,
			columns: oneOf$1("2", "3", "4")
		}
	},
	layer: {
		inside: "blocks",
		props: {}
	},
	spacer: {
		inside: "nothing",
		props: {}
	},
	icon: {
		inside: "nothing",
		props: {
			name: { is: "icon" },
			src: { is: "file" }
		}
	},
	name: {
		inside: "nothing",
		props: {}
	},
	state: {
		inside: "nothing",
		props: {}
	},
	value: {
		inside: "nothing",
		props: {
			unit: oneOf$1("normal", "small", "none"),
			places: oneOf$1("0", "1", "2", "3")
		}
	},
	text: {
		inside: "text",
		props: { lines: oneOf$1("1", "2", "3") }
	},
	image: {
		inside: "nothing",
		props: {
			src: { is: "file" },
			fit: oneOf$1("cover", "contain"),
			ratio: oneOf$1("1:1", "4:3", "16:9", "auto")
		}
	},
	chart: {
		inside: "nothing",
		props: {
			range: oneOf$1("24h"),
			fill: { is: "yes" }
		}
	},
	bar: {
		inside: "nothing",
		props: RANGE
	},
	ring: {
		inside: "one",
		props: RANGE
	},
	chip: {
		inside: "text",
		props: { icon: { is: "icon" } }
	},
	slider: {
		inside: "nothing",
		props: {}
	},
	dial: {
		inside: "one",
		props: {}
	},
	toggle: {
		inside: "nothing",
		props: {}
	},
	buttons: {
		inside: "nothing",
		props: {}
	}
};
var TAGS = {
	template: {
		inside: "blocks",
		props: {
			name: { is: "words" },
			for: { is: "kinds" }
		}
	},
	face: {
		inside: "blocks",
		props: { size: { is: "sizes" } }
	},
	slot: {
		inside: "nothing",
		props: {
			name: { is: "words" },
			label: { is: "words" },
			for: { is: "kinds" },
			optional: { is: "yes" }
		}
	},
	css: {
		inside: "css",
		props: {}
	}
};
var CONTROL_KINDS = [
	"slider",
	"dial",
	"toggle",
	"buttons"
];
var isBlock = (tag) => Object.hasOwn(BLOCKS, tag);
var isControl = (kind) => CONTROL_KINDS.includes(kind);
var blockRules = (kind) => ({
	...BLOCKS[kind].props,
	...EVERY_BLOCK
});
var propsOf = (tag) => isBlock(tag) ? blockRules(tag) : Object.hasOwn(TAGS, tag) ? TAGS[tag].props : null;
var isOwnProp = (kind, name) => Object.hasOwn(BLOCKS[kind].props, name);
var insideOf = (tag) => isBlock(tag) ? BLOCKS[tag].inside : Object.hasOwn(TAGS, tag) ? TAGS[tag].inside : null;
// src/templates/problems.ts
function placeOf(text, at) {
	let line = 1;
	let column = 1;
	for (let i = 0; i < at.from; i += 1) {
		const sign = text.charCodeAt(i);
		if (sign === 10 || sign === 13 && text.charCodeAt(i + 1) !== 10) {
			line += 1;
			column = 1;
		} else if ((sign & 64512) !== 56320) column += 1;
	}
	return {
		line,
		column
	};
}
var problemAt = (text, code, at, more = {}) => ({
	code,
	level: "error",
	at,
	...placeOf(text, at),
	...more
});
// src/templates/types.ts
var DRAWN = {
	light: true,
	switch: true,
	button: true,
	sensor: true,
	multi: true,
	tank: true,
	climate: true,
	cover: true,
	media: true,
	guard: true,
	fan: true,
	vacuum: true,
	appliance: true,
	charger: true,
	car: true,
	mower: true,
	fridge: true,
	cooking: true,
	humidity: true,
	generic: true,
	flow: true,
	camera: false,
	widget: false
};
var TEMPLATE_KINDS = Object.keys(DRAWN).filter((kind) => DRAWN[kind]);
var BLOCK_KINDS = [
	"stack",
	"row",
	"grid",
	"layer",
	"spacer",
	"icon",
	"name",
	"state",
	"value",
	"text",
	"image",
	"chart",
	"bar",
	"ring",
	"chip",
	"slider",
	"dial",
	"toggle",
	"buttons"
];
var TEMPLATE_LIMITS = {
	templates: 50,
	totalBytes: 524288,
	textBytes: 16384,
	name: 60,
	faces: 4,
	blocks: 40,
	depth: 6,
	controls: 3,
	charts: 2,
	images: 4,
	slots: 8,
	slotLabel: 60,
	shownCharts: 12,
	shownImages: 12,
	undone: 10
};
// src/templates/markup.ts
var MOST_PROBLEMS$1 = 20;
var MOST_OPEN = 40;
var LONGEST_WORD = 40;
var SIGNS = {
	lt: "<",
	gt: ">",
	amp: "&",
	quot: "\"",
	apos: "'"
};
var SIGN$2 = /&(lt|gt|amp|quot|apos);/g;
var VALUE = String.raw`\{\{|\{[^{}<]*(?:<(?!/)[^{}<]*)*\}`;
var SIGN_IN_TEXT = new RegExp(`${VALUE}|${SIGN$2.source}`, "g");
new RegExp(`${VALUE}|[<&]`, "g");
var TAG_IN_TEXT = new RegExp(`${VALUE}|<`, "g");
var asSaid = (whole, sign) => sign === void 0 ? whole : SIGNS[sign];
var readText = (raw) => raw.replace(SIGN_IN_TEXT, asSaid);
var readValue = (raw) => raw.replace(SIGN$2, asSaid);
function offsetsOf(source, piece) {
	const [{ from, to }, signs] = "valueAt" in piece ? [piece.valueAt, SIGN$2] : [piece.at, SIGN_IN_TEXT];
	const raw = source.slice(from, to);
	const offsets = [];
	let next = 0;
	const upTo = (end) => {
		for (; next < end; next += 1) offsets.push(from + next);
	};
	for (const found of raw.matchAll(signs)) {
		if (found[1] === void 0) continue;
		upTo(found.index + 1);
		next = found.index + found[0].length;
	}
	upTo(raw.length);
	return offsets;
}
function wordOf(text) {
	const signs = [...text.trim().slice(0, 160).replace(/\s+/g, " ")];
	return signs.length > LONGEST_WORD ? `${signs.slice(0, 39).join("")}…` : signs.join("");
}
var CLOSES = {
	"\"": /"/g,
	"'": /'/g,
	"“": /["“”„]/g,
	"”": /["“”„]/g,
	"„": /["“”„]/g
};
var NOT_BEHIND = /[\p{L}\p{N}_"“”„']/u;
var Reader = class {
	text;
	problems = [];
	before = [];
	after = [];
	open = [];
	found = /* @__PURE__ */ new Map();
	root = null;
	at = 0;
	stopped = false;
	constructor(text) {
		this.text = text;
	}
	read() {
		const { text } = this;
		let since = 0;
		const put = (to) => {
			if (to > since) this.putText(since, to);
		};
		while (!this.stopped) {
			const next = this.nextTag();
			if (next === null) {
				put(text.length);
				break;
			}
			this.at = next;
			const [begin] = this.match(/<(?:!--|\/?[A-Za-z])/y) ?? [];
			if (begin === void 0) {
				this.straySign();
				continue;
			}
			put(next);
			if (this.stopped) break;
			if (begin === "<!--") this.comment();
			else if (begin.startsWith("</")) this.close();
			else this.begin();
			since = this.at;
		}
		if (!this.stopped) {
			while (this.open.length > 0) this.unclosed(this.open.pop());
			if (!this.root && this.problems.length === 0) this.wrong("noTemplate", {
				from: 0,
				to: 0
			});
		}
		this.problems.sort((a, b) => a.at.from - b.at.from);
		return {
			text,
			before: this.before,
			root: this.root,
			after: this.after,
			problems: this.problems
		};
	}
	wrong(code, at, more = {}) {
		if (this.problems.length < MOST_PROBLEMS$1) this.problems.push(problemAt(this.text, code, at, more));
	}
	match(what) {
		what.lastIndex = this.at;
		return what.exec(this.text);
	}
	take(what) {
		const found = this.match(what);
		if (found) this.at += found[0].length;
		return found;
	}
	firstOf(begin, from) {
		const before = this.found.get(begin);
		if (before !== void 0 && before >= from) return before;
		const what = new RegExp(`${begin}(?![\\w-])`, "g");
		what.lastIndex = from;
		const at = what.exec(this.text)?.index ?? this.text.length;
		this.found.set(begin, at);
		return at;
	}
	nextTag() {
		const top = this.open.at(-1);
		if (!top || insideOf(top.tag) !== "text") {
			const next = this.text.indexOf("<", this.at);
			return next === -1 ? null : next;
		}
		return this.nextInText(this.at);
	}
	nextInText(from) {
		TAG_IN_TEXT.lastIndex = from;
		for (let found = TAG_IN_TEXT.exec(this.text); found; found = TAG_IN_TEXT.exec(this.text)) if (found[0] === "<") return found.index;
		return null;
	}
	straySign() {
		const from = this.at;
		const inText = this.open.length > 0 && insideOf(this.open.at(-1).tag) === "text";
		const [word] = this.match(/<[^\s<]*/y);
		this.wrong("badSign", {
			from,
			to: from + word.length
		}, {
			with: { word: wordOf(word) },
			...inText ? { fix: {
				at: {
					from,
					to: from + 1
				},
				text: "&lt;",
				how: "fix"
			} } : {}
		});
		this.at += 1;
	}
	putText(from, to) {
		const raw = this.text.slice(from, to);
		const top = this.open.at(-1);
		if (top && insideOf(top.tag) === "text") {
			top.children.push({
				type: "text",
				text: readText(raw),
				at: {
					from,
					to
				}
			});
			return;
		}
		const said = raw.trim();
		if (said === "") return;
		const start = from + raw.length - raw.trimStart().length;
		const at = {
			from: start,
			to: start + said.length
		};
		if (top) top.children.push({
			type: "text",
			text: readText(said),
			at
		});
		else this.outside(at);
	}
	outside(at) {
		if (this.root) this.wrong("badSign", at, { with: { word: wordOf(this.text.slice(at.from, at.to)) } });
		else this.wrong("noTemplate", at);
		this.stopped = true;
	}
	comment() {
		const from = this.at;
		const end = this.text.indexOf("-->", from + 4);
		if (end === -1) {
			this.wrong("notClosed", {
				from,
				to: from + 4
			}, { with: {
				tag: "<!--",
				short: "<!-- … -->",
				end: "-->"
			} });
			this.stopped = true;
			return;
		}
		this.at = end + 3;
		const comment = {
			type: "comment",
			text: this.text.slice(from + 4, end),
			at: {
				from,
				to: this.at
			}
		};
		(this.open.at(-1)?.children ?? (this.root ? this.after : this.before)).push(comment);
	}
	close() {
		const from = this.at;
		const [, tag] = this.take(/<\/([\w-]+)/y);
		const named = this.at;
		const whole = this.take(/\s*>/y) !== null;
		const place = {
			from,
			to: this.at
		};
		const depth = this.open.map((node) => node.tag).lastIndexOf(tag);
		if (depth === -1) {
			if (this.open.length > 0 || this.root) this.wrong("closedOnly", place, { with: { end: `</${tag}>` } });
			else this.outside(place);
			return;
		}
		if (!whole) this.wrong("badSign", place, {
			with: { word: `</${tag}` },
			fix: {
				at: {
					from: named,
					to: named
				},
				text: ">",
				how: "fix"
			}
		});
		while (this.open.length > depth + 1) this.unclosed(this.open.pop());
		this.open.pop().at.to = this.at;
	}
	begin() {
		const { node, closed } = this.head();
		const { tag } = node;
		const top = this.open.at(-1);
		if (!top && (this.root || tag !== "template")) {
			this.outside(node.head);
			return;
		}
		if (this.open.length >= MOST_OPEN) {
			this.wrong("tooDeep", node.head, { with: { max: TEMPLATE_LIMITS.depth } });
			this.stopped = true;
			return;
		}
		if (top) top.children.push(node);
		else this.root = node;
		if (closed) return;
		const inside = insideOf(tag);
		if (inside === "css") this.css(node);
		else if ((inside === "nothing" || inside === "text") && !this.ends(tag, inside === "text")) {
			if (inside === "text") this.looseText(node);
			this.unclosed(node);
		} else this.open.push(node);
	}
	ends(tag, inText) {
		const end = this.firstOf(`</${tag}`, this.at);
		return end < this.text.length && (end < this.firstOf(`<${tag}`, this.at) || inText && this.nextInText(this.at) === end);
	}
	css(node) {
		const from = this.at;
		const end = this.firstOf("</css", from);
		if (this.text.slice(from, end).trim() !== "") node.children.push({
			type: "text",
			text: this.text.slice(from, end),
			at: {
				from,
				to: end
			}
		});
		this.at = end;
		if (end < this.text.length) {
			this.open.push(node);
			return;
		}
		this.wrong("notClosed", node.head, { with: {
			tag: "<css>",
			short: "<css/>",
			end: "</css>"
		} });
		this.stopped = true;
	}
	looseText(node) {
		const raw = this.text.slice(this.at, this.nextInText(this.at) ?? this.text.length).trimEnd();
		const at = {
			from: this.at,
			to: this.at + raw.length
		};
		if (raw !== "") node.children.push({
			type: "text",
			text: readText(raw),
			at
		});
		this.at = at.to;
	}
	unclosed(node) {
		const { tag, head } = node;
		const last = node.children.at(-1);
		node.at.to = Math.max(node.at.to, last?.at.to ?? 0);
		if (this.text[head.to - 1] !== ">") return;
		const inside = insideOf(tag);
		const end = `</${tag}>`;
		const insert = (at, text) => ({
			at: {
				from: at,
				to: at
			},
			text,
			how: "fix"
		});
		const fix = !last || inside === "nothing" ? insert(head.to - 1, "/") : inside === "text" ? insert(last.at.to, end) : node === this.root ? insert(this.text.length, end) : void 0;
		this.wrong("notClosed", head, {
			with: {
				tag: `<${tag}>`,
				short: node.props.length > 0 ? `<${tag} … />` : `<${tag}/>`,
				end
			},
			...fix ? { fix } : {}
		});
	}
	head() {
		const from = this.at;
		const [, tag] = this.take(/<([\w-]+)/y);
		const props = [];
		const names = /* @__PURE__ */ new Set();
		const done = (closed, to = this.at) => ({
			node: {
				type: "tag",
				tag,
				props,
				children: [],
				at: {
					from,
					to
				},
				head: {
					from,
					to
				}
			},
			closed
		});
		for (;;) {
			this.take(/\s+/y);
			const [end] = this.take(/\/?\s*>/y) ?? [];
			if (end !== void 0) return done(end.startsWith("/"));
			if (this.at >= this.text.length || this.text[this.at] === "<") {
				const to = from + this.text.slice(from, this.at).trimEnd().length;
				const inside = insideOf(tag);
				const text = inside === "text" || inside === null ? null : inside === "nothing" ? "/>" : ">";
				this.wrong("badSign", {
					from,
					to
				}, {
					with: { word: wordOf(this.text.slice(from, to)) },
					...text ? { fix: {
						at: {
							from: to,
							to
						},
						text,
						how: "fix"
					} } : {}
				});
				return done(inside === "nothing", to);
			}
			const prop = this.prop();
			if (!prop) {
				const [word] = this.take(/\/|[^\s<>/]+/y);
				this.wrong("badSign", {
					from: this.at - word.length,
					to: this.at
				}, { with: { word: wordOf(word) } });
				continue;
			}
			if (names.has(prop.name)) this.wrong("twice", prop.at, { with: { prop: prop.name } });
			names.add(prop.name);
			props.push(prop);
		}
	}
	prop() {
		const from = this.at;
		const [, name] = this.take(/([A-Za-z][\w-]*)/y) ?? [];
		if (name === void 0) return null;
		if (!this.take(/\s*=\s*/y)) return {
			name,
			value: "",
			bare: true,
			at: {
				from,
				to: this.at
			},
			valueAt: {
				from: this.at,
				to: this.at
			}
		};
		const quote = CLOSES[this.text[this.at] ?? ""];
		if (quote) {
			quote.lastIndex = this.at + 1;
			const end = quote.exec(this.text)?.index;
			if (end !== void 0 && !NOT_BEHIND.test(this.text[end + 1] ?? "")) {
				const valueAt = {
					from: this.at + 1,
					to: end
				};
				this.at = end + 1;
				return {
					name,
					value: readValue(this.text.slice(valueAt.from, end)),
					at: {
						from,
						to: this.at
					},
					valueAt
				};
			}
			this.at += 1;
		}
		const start = this.at;
		this.take(/(?:[^\s<>/"'“”„]|\/(?!\s*>))+/y);
		const valueAt = {
			from: start,
			to: this.at
		};
		this.wrong("quote", {
			from,
			to: this.at
		}, { with: { prop: name } });
		return {
			name,
			value: readValue(this.text.slice(start, this.at)),
			at: {
				from,
				to: this.at
			},
			valueAt
		};
	}
};
var readMarkup = (text) => new Reader(text).read();
// src/templates/check.ts
var MOST_PROBLEMS = 50;
var MOST_OPTIONS = 8;
var LONGEST_LIST = 12;
function placedIn(source, pieces, { from, to }) {
	const offsets = pieces.flatMap((piece) => offsetsOf(source, piece));
	const last = pieces.at(-1);
	const end = last ? "valueAt" in last ? last.valueAt.to : last.at.to : 0;
	const start = offsets[from] ?? end;
	return {
		from: start,
		to: to > from ? (offsets[to - 1] ?? end - 1) + 1 : start
	};
}
var PART = /^[a-z][a-z0-9-]{0,23}$/;
var listed$1 = (options) => (options.length > LONGEST_LIST ? [...options.slice(0, MOST_OPTIONS), "…"] : options).join(", ");
var ICONS = ICON_LIBRARY.flatMap(({ icons }) => icons.map(({ name }) => name));
function optionsOf(rule) {
	switch (rule.is) {
		case "option": return rule.options;
		case "yes": return YES_NO;
		case "icon": return ICONS;
		case "number": return [
			"0",
			"1",
			"2",
			"…"
		];
		default: return null;
	}
}
function canBe(rule, value) {
	switch (rule.is) {
		case "icon": return isLibraryIcon(value);
		case "number": return NUMBER$2.test(value.trim());
		case "option":
		case "yes": return optionsOf(rule).includes(value);
		case "file": return assetName(value) !== null;
		case "part": return PART.test(value);
		case "sizes": return value.trim() !== "" && wordsOf$1(value).every((word) => FACE_SIZES.includes(word));
		case "kinds": return wordsOf$1(value).every(isKind$1);
		case "condition": return readWhen(value).ok;
		case "value":
		case "words": return true;
	}
}
var wordsOf$1 = (value) => value.split(/\s+/).filter(Boolean);
var KINDS = [...TEMPLATE_KINDS, "any"];
var isKind$1 = (word) => KINDS.includes(word);
var NEVER = ["camera", "widget"];
var COUNTED = [
	{
		kinds: BLOCK_KINDS,
		most: TEMPLATE_LIMITS.blocks,
		code: "tooManyBlocks"
	},
	{
		kinds: BLOCK_KINDS.filter(isControl),
		most: TEMPLATE_LIMITS.controls,
		code: "tooManyControls"
	},
	{
		kinds: ["chart"],
		most: TEMPLATE_LIMITS.charts,
		code: "tooManyCharts"
	},
	{
		kinds: ["image"],
		most: TEMPLATE_LIMITS.images,
		code: "tooManyImages"
	}
];
var Checker = class {
	text;
	silent;
	problems = [];
	texts = /* @__PURE__ */ new Map();
	whens = /* @__PURE__ */ new Map();
	slots = [];
	sizes = /* @__PURE__ */ new Set();
	constructor(text, silent) {
		this.text = text;
		this.silent = silent;
	}
	get full() {
		return this.silent || this.problems.length >= MOST_PROBLEMS;
	}
	wrong(code, at, detail = {}) {
		if (!this.full) this.problems.push(problemAt(this.text, code, at, detail));
	}
	replace(at, near) {
		return near === null ? {} : { fix: {
			at,
			text: near,
			how: "replace"
		} };
	}
	template(root) {
		const props = this.props(root);
		const name = props.get("name");
		const said = name?.value.trim() ?? "";
		if (said === "") this.wrong("nameEmpty", name?.at ?? root.head);
		else if ([...said].length > TEMPLATE_LIMITS.name) this.wrong("nameLong", name.valueAt, { with: { max: TEMPLATE_LIMITS.name } });
		const kinds = this.kinds(props.get("for"));
		const asked = props.get("for");
		if (!asked || wordsOf$1(asked.value).length === 0) this.wrong("kindEmpty", asked?.at ?? root.head);
		const children = this.tagsIn(root);
		children.filter(({ tag }) => tag === "slot").forEach((node, at) => {
			if (at < TEMPLATE_LIMITS.slots) this.slot(node);
			else if (at === TEMPLATE_LIMITS.slots) this.wrong("tooManySlots", node.head, { with: { max: TEMPLATE_LIMITS.slots } });
		});
		const written = children.filter(({ tag }) => tag === "face");
		if (written.length === 0) this.wrong("noFace", root.head);
		if (written.length > TEMPLATE_LIMITS.faces) this.wrong("tooManyFaces", written[TEMPLATE_LIMITS.faces].head, { with: { max: TEMPLATE_LIMITS.faces } });
		const faces = written.slice(0, TEMPLATE_LIMITS.faces).map((node) => this.face(node));
		for (const node of children) if (node.tag === "css") this.props(node);
		else if (node.tag !== "slot" && node.tag !== "face") this.misplaced(node, root, [
			"face",
			"slot",
			"css"
		]);
		const css = children.flatMap((node) => node.tag === "css" ? node.children : []).map((node) => node.type === "text" ? node.text : "").join("\n").replace(/\r\n?/g, "\n");
		return {
			name: said,
			kinds,
			slots: this.slots,
			css,
			faces
		};
	}
	tagsIn(node) {
		return node.children.flatMap((child) => {
			if (child.type === "text") this.wrong("strayText", child.at);
			return child.type === "tag" ? [child] : [];
		});
	}
	misplaced(node, parent, options) {
		if (this.full) return;
		const { tag, at, head } = node;
		if (propsOf(tag) !== null) {
			this.wrong("inside", head, { with: {
				block: parent.tag,
				word: tag
			} });
			return;
		}
		const near = nearest(tag, options);
		const [from, to] = [head.from + 1, head.from + 1 + tag.length];
		const fix = near === null ? {} : head.to === at.to ? this.replace({
			from,
			to
		}, near) : this.replace(at, `<${near}${this.text.slice(to, at.to).replace(new RegExp(`</${tag}(\\s*>)$`), `</${near}$1`)}`);
		this.wrong("unknownBlock", head, {
			with: {
				word: tag,
				...near === null ? {} : { near }
			},
			...fix
		});
	}
	props(node) {
		const rules = propsOf(node.tag);
		const right = /* @__PURE__ */ new Map();
		for (const prop of node.props) {
			const { name } = prop;
			const rule = Object.hasOwn(rules, name) ? rules[name] : null;
			if (!rule) {
				if (this.full) continue;
				const near = nearest(name, Object.keys(rules).filter((one) => !node.props.some((other) => other.name === one)));
				const fits = near !== null && (prop.bare ? rules[near].is === "yes" : canBe(rules[near], prop.value));
				this.wrong("unknownProp", prop.at, {
					with: {
						block: node.tag,
						word: name,
						...near === null ? {} : { near }
					},
					...fits ? this.replace({
						from: prop.at.from,
						to: prop.at.from + name.length
					}, near) : {}
				});
			} else if (this.fits(rule, prop)) right.set(name, rule.is === "yes" && prop.bare ? {
				...prop,
				value: "true"
			} : prop);
		}
		return right;
	}
	fits(rule, prop) {
		const { name, value, bare, valueAt } = prop;
		const at = bare ? prop.at : valueAt;
		if (rule.is === "words" || rule.is === "kinds" || rule.is === "sizes") return true;
		if (rule.is === "condition") return this.condition(prop);
		if (rule.is === "yes" && bare || canBe(rule, value)) return true;
		if (rule.is === "file") this.wrong("address", at);
		else if (rule.is === "part") this.wrong("partName", at);
		else this.badOption(name, value, at, optionsOf(rule));
		return false;
	}
	badOption(prop, word, at, options) {
		const near = nearest(word, options);
		this.wrong("badOption", at, {
			with: {
				prop,
				word,
				options: listed$1(options),
				...near === null ? {} : { near }
			},
			...this.replace(at, near)
		});
	}
	condition(prop) {
		const read = readWhen(prop.value);
		this.whens.set(prop, read);
		if (!read.ok) this.unread(prop.value, read.error, [prop]);
		return read.ok;
	}
	unread(text, error, pieces) {
		this.wrong("value", placedIn(this.text, pieces, error.at), { value: {
			text,
			error
		} });
	}
	wordsIn(prop) {
		if (!prop) return [];
		return [...prop.value.matchAll(/\S+/g)].slice(0, MOST_PROBLEMS).map((found) => ({
			word: found[0],
			at: placedIn(this.text, [prop], {
				from: found.index,
				to: found.index + found[0].length
			})
		}));
	}
	kinds(prop) {
		const kinds = /* @__PURE__ */ new Set();
		for (const { word, at } of this.wordsIn(prop)) if (isKind$1(word)) kinds.add(word);
		else if (NEVER.includes(word)) this.wrong("kindNever", at, { with: { word } });
		else this.wrong("kindUnknown", at, {
			with: { word },
			...this.replace(at, nearest(word, KINDS))
		});
		return [...kinds];
	}
	slot(node) {
		const props = this.props(node);
		this.tagsIn(node).forEach((child) => this.misplaced(child, node, []));
		const [name, label] = [props.get("name"), props.get("label")];
		const word = name?.value ?? "";
		if (word === "") {
			this.wrong("needs", name?.at ?? node.head, { with: {
				block: "slot",
				prop: "name"
			} });
			return;
		}
		const problem = slotNameProblem(word, this.slots.map((slot) => slot.name));
		if (problem) this.wrong(problem === "taken" ? "slotTwice" : "slotName", name.valueAt, { with: { word } });
		const said = label?.value.trim() ?? "";
		if (said === "") this.wrong("slotLabel", label?.at ?? node.head, { with: { word } });
		else if ([...said].length > TEMPLATE_LIMITS.slotLabel) this.wrong("nameLong", label.valueAt, { with: { max: TEMPLATE_LIMITS.slotLabel } });
		const kinds = this.kinds(props.get("for"));
		if (problem === null) this.slots.push({
			name: word,
			label: said,
			kinds: kinds.length > 0 ? kinds : ["any"],
			optional: props.get("optional")?.value === "true",
			at: node.at
		});
	}
	face(node) {
		const prop = this.props(node).get("size");
		const words = this.wordsIn(prop);
		if (words.length === 0) this.wrong("needs", prop?.at ?? node.head, { with: {
			block: "face",
			prop: "size"
		} });
		const sizes = [];
		for (const { word, at } of words) {
			const size = FACE_SIZES.find((one) => one === word);
			if (!size) this.badOption("size", word, at, FACE_SIZES);
			else if (this.sizes.has(size)) this.wrong("faceTwice", at, { with: { size } });
			else {
				this.sizes.add(size);
				sizes.push(size);
			}
		}
		return {
			sizes,
			blocks: this.blocks(node, {
				deep: 1,
				round: null,
				count: /* @__PURE__ */ new Map()
			}),
			at: node.at
		};
	}
	blocks(parent, around) {
		const children = this.tagsIn(parent);
		if (insideOf(parent.tag) === "one" && children.length > 1) this.wrong("oneInside", children[1].head, { with: { block: parent.tag } });
		return children.flatMap((node) => {
			if (!isBlock(node.tag) || insideOf(parent.tag) === "nothing") {
				this.misplaced(node, parent, BLOCK_KINDS);
				return [];
			}
			return this.block(node, node.tag, around) ?? [];
		});
	}
	block(node, kind, { deep, round, count }) {
		if (deep > TEMPLATE_LIMITS.depth) {
			this.wrong("tooDeep", node.head, { with: { max: TEMPLATE_LIMITS.depth } });
			return null;
		}
		for (const { kinds, most, code } of COUNTED) {
			if (!kinds.includes(kind)) continue;
			const now = (count.get(code) ?? 0) + 1;
			count.set(code, now);
			if (now === most + 1) this.wrong(code, node.head, { with: { max: most } });
		}
		if (round && isControl(kind)) this.wrong("inside", node.head, { with: {
			block: round,
			word: kind
		} });
		const props = this.props(node);
		if (kind === "image" && !node.props.some(({ name }) => name === "src")) this.wrong("needs", node.head, { with: {
			block: kind,
			prop: "src"
		} });
		const of = props.get("of");
		if (of && isControl(kind) && this.slots.some(({ name }) => of.value === name || of.value.startsWith(`${name}.`))) this.wrong("controlSlot", of.valueAt, { with: { word: of.value } });
		const said = insideOf(kind) === "text" ? this.said(node) : null;
		const children = said === null ? this.blocks(node, {
			deep: deep + 1,
			round: insideOf(kind) === "one" ? round ?? kind : round,
			count
		}) : [];
		const own = Object.fromEntries([...props].filter(([name]) => isOwnProp(kind, name)).map(([name, { value }]) => [name, value]));
		const one = (name) => {
			const value = props.get(name)?.value;
			return value ? { [name]: value } : {};
		};
		const block = {
			kind,
			...one("size"),
			...one("align"),
			...one("colour"),
			...one("when"),
			...one("part"),
			...one("of"),
			own,
			...said === null ? {} : { text: said.text },
			children,
			at: node.at
		};
		const when = props.get("when");
		this.texts.set(block, {
			when: (when && this.whens.get(when)) ?? null,
			text: said?.parsed ?? null
		});
		return block;
	}
	said(node) {
		const pieces = node.children.filter((child) => child.type === "text");
		for (const child of node.children) if (child.type === "tag") this.wrong("inside", child.head, { with: {
			block: node.tag,
			word: child.tag
		} });
		const text = pieces.map((piece) => piece.text).join("");
		const parsed = parseValueText(text);
		if (!parsed.ok) this.unread(text, parsed.error, pieces);
		return {
			text,
			parsed
		};
	}
};
var byPlace = (a, b) => a.at.from - b.at.from || a.at.to - b.at.to;
function checkTemplate(markup) {
	const { text, root } = markup;
	const checker = new Checker(text, markup.problems.length > 0);
	const draft = root && checker.template(root);
	const bytes = new TextEncoder().encode(text).length;
	const problems = [...bytes > TEMPLATE_LIMITS.textBytes ? [problemAt(text, "tooBig", {
		from: 0,
		to: 0
	}, { with: {
		size: Math.ceil(bytes / 1024 * 10) / 10,
		max: TEMPLATE_LIMITS.textBytes / 1024
	} })] : [], ...[...markup.problems, ...checker.problems].sort(byPlace)].slice(0, MOST_PROBLEMS);
	return {
		template: problems.length > 0 ? null : draft,
		draft,
		texts: checker.texts,
		markup,
		problems
	};
}
var readTemplate = (text) => checkTemplate(readMarkup(text));
TEMPLATE_LIMITS.templates + 10;
function partsOf({ faces }) {
	const parts = /* @__PURE__ */ new Map([["tpl", /* @__PURE__ */ new Set(["tpl"])]]);
	const visit = ({ kind, part, children }) => {
		const own = `block-${kind}`;
		for (const name of [
			"block",
			own,
			...part === void 0 ? [] : [part]
		]) parts.set(name, (parts.get(name) ?? /* @__PURE__ */ new Set()).add(own));
		children.forEach(visit);
	};
	for (const { blocks } of faces) blocks.forEach(visit);
	return new Map([...parts].map(([name, kinds]) => [name, [...kinds]]));
}
function templateCss(css, parts, { list, prefix, looks, pictures, assets, calm = false, line = (own) => own }) {
	if (css.trim() === "") return {
		css: "",
		problems: []
	};
	const own = sanitizeCss(css, {
		list,
		keyframes: prefix,
		version: 2,
		ends: true,
		scope: parts,
		...assets ? { assets: { picture: assets.picture } } : {}
	});
	const problems = own.messages.map(({ kind, line: at, detail }) => ({
		kind,
		line: line(at),
		detail
	}));
	if (looks.some((tokens) => cssFakesAlarm(css, tokens, 2, pictures, parts))) return {
		css: "",
		problems: [{
			kind: "alarm",
			line: line(1),
			detail: ""
		}, ...problems]
	};
	return {
		css: [own, calm ? own.plain : own.effects].map(({ dashboard }) => dashboard).filter((text) => text !== "").join("\n"),
		problems
	};
}
// src/theme/pack-words.ts
var WORD = /[\p{L}\p{N}](?:\p{Cf}*[\p{L}\p{N}\p{M}])*/gu;
var BETWEEN$1 = /^(?:[\s\p{Cf}\p{M}]*[^\s\p{Cf}\p{M}<>{}]){0,3}[\s\p{Cf}\p{M}]*$/u;
var SIGN$1 = /&(?:lt|gt|amp|quot|apos);/g;
var plain$3 = (word) => word.normalize("NFKD").replace(/[\p{M}\p{Cf}]/gu, "").toLowerCase();
var wordsOf = (text) => (text.match(WORD) ?? []).map(plain$3).filter(Boolean);
function phrasesOf(list) {
	const byFirst = /* @__PURE__ */ new Map();
	for (const phrase of list) {
		const [first] = phrase.words;
		if (first === void 0) continue;
		const same = byFirst.get(first);
		if (same) same.push(phrase);
		else byFirst.set(first, [phrase]);
	}
	for (const same of byFirst.values()) same.sort((a, b) => b.words.length - a.words.length);
	return byFirst;
}
function phrasesIn(text, phrases) {
	if (phrases.size === 0) return [];
	const known = /* @__PURE__ */ new Map();
	const plainly = text.replace(SIGN$1, (sign) => " ".repeat(sign.length));
	const words = Array.from(plainly.matchAll(WORD), ({ 0: whole, index }) => {
		const word = known.get(whole) ?? plain$3(whole);
		known.set(whole, word);
		return {
			word,
			from: index,
			to: index + whole.length
		};
	});
	const found = [];
	for (let at = 0; at < words.length;) {
		const phrase = phrases.get(words[at].word)?.find((one) => one.words.every((word, i) => {
			const next = words[at + i];
			return next?.word === word && (i === 0 || BETWEEN$1.test(plainly.slice(words[at + i - 1].to, next.from)));
		}));
		const last = at + (phrase?.words.length ?? 1);
		if (phrase) found.push({
			phrase,
			from: words[at].from,
			to: words[last - 1].to
		});
		at = last;
	}
	return found;
}
var SAID = phrasesOf([
	["state", [
		"open",
		"dicht",
		"gesloten",
		"op slot",
		"van slot",
		"vergrendeld",
		"ontgrendeld",
		"aan",
		"uit",
		"ingeschakeld",
		"uitgeschakeld"
	]],
	["state", [
		"closed",
		"shut",
		"locked",
		"unlocked",
		"on",
		"off",
		"armed",
		"disarmed"
	]],
	["alarm", [
		"alarm",
		"rook",
		"brand",
		"hitte",
		"co",
		"koolmonoxide",
		"water",
		"droog",
		"inbraak",
		"sabotage"
	]],
	["alarm", [
		"smoke",
		"fire",
		"heat",
		"carbon monoxide",
		"dry",
		"burglary",
		"break-in",
		"intruder",
		"tampering"
	]],
	["alarm", [
		"te veel co2",
		"co2 in orde",
		"too much co2",
		"co2 fine"
	]]
].flatMap(([means, words]) => words.map((word) => ({
	words: wordsOf(word),
	means
}))));
function stateWordsIn(text) {
	let own = text;
	for (const { from, to, closed } of tagsOf(text)) if (closed) own = `${own.slice(0, from)}${"{".repeat(to - from)}${own.slice(to)}`;
	const seen = /* @__PURE__ */ new Map();
	for (const { phrase, from, to } of phrasesIn(own, SAID)) if (!seen.has(phrase)) seen.set(phrase, {
		word: own.slice(from, to),
		what: phrase.means
	});
	return [...seen.values()];
}
// src/templates/fixed-texts.ts
var written = (nodes) => nodes.flatMap((node) => node.type === "text" ? [node.text] : node.type === "choice" ? node.branches.flatMap(({ then }) => written(then)) : []);
function fixedTexts({ texts }) {
	const all = [...texts].flatMap(([{ text = "" }, { text: parsed }]) => parsed === null ? [] : parsed.ok ? written(parsed.nodes) : [text]);
	return [...new Set(all.map((text) => text.replace(/\s+/g, " ").trim()).filter((text) => text !== ""))];
}
// src/templates/ids.ts
var START = "tpl-start-";
var MADE = /^tpl-[a-z0-9]{16}$/;
var STARTER = /^tpl-start-[a-z0-9-]{1,40}$/;
var isTemplateId = (raw) => typeof raw === "string" && (MADE.test(raw) || STARTER.test(raw));
var isStarterId = (id) => id.startsWith(START);
// src/templates/legible.ts
var LETTERS$1 = 4.5;
var MARKS = 3;
var hasPhoto = ({ kind, children }) => kind === "image" || children.some(hasPhoto);
function drawnWith({ faces }) {
	const drawn = /* @__PURE__ */ new Map();
	let onPhoto = false;
	const add = (what, end, min, inside) => {
		const key = `${what}${end} ${inside}`;
		drawn.set(key, {
			what,
			end,
			min: Math.max(min, drawn.get(key)?.min ?? 0),
			inside
		});
	};
	const visit = (block, around, inRound) => {
		const { kind, size, colour = "auto", children } = block;
		const role = colour === "auto" ? around : colour;
		const coloured = role !== "auto";
		const quiet = !coloured && size === "s" ? "muted" : role;
		const drawnIn = coloured ? role : "primary";
		switch (kind) {
			case "name":
			case "state":
			case "text":
				add(quiet, "", LETTERS$1, coloured);
				break;
			case "value":
				add(role, "", LETTERS$1, coloured);
				break;
			case "chart":
				add(drawnIn, "", LETTERS$1, coloured);
				break;
			case "chip":
				add(role, "-pill", LETTERS$1, coloured);
				break;
			case "icon":
				if (!inRound) add(quiet, "", MARKS, coloured);
				else if (coloured) add(role, "-pill", MARKS, coloured);
				break;
			case "bar":
				add(drawnIn, "", MARKS, coloured);
				break;
			case "dial":
				add("dial", "", MARKS, false);
				add(colour, "", MARKS, false);
				break;
			case "ring":
				add(colour, "", MARKS, true);
				break;
			case "layer": onPhoto ||= children.some(hasPhoto);
		}
		for (const child of children) visit(child, role, kind === "dial" || kind === "ring");
	};
	for (const { blocks } of faces) for (const block of blocks) visit(block, "auto", false);
	return {
		drawn: [...drawn.values()],
		onPhoto
	};
}
var inFace = (name) => `--tpl${name.slice(1)}`;
function pairFor({ what, end, min, inside }, on, own) {
	const pair = pairOf(what === "dial" ? `dial-${on ? "on" : "off"}` : `block-${on ? "on-" : ""}${what}${end}`);
	const nameOf = (name) => inside && name.startsWith("--block-") && Object.hasOwn(own, name) ? inFace(name) : name;
	return {
		...pair,
		fg: nameOf(pair.fg),
		stack: pair.stack.map(nameOf),
		min
	};
}
var FOR_ALL = /^\[part~="tpl"\]\{([^{}]*)\}$/gm;
var PAINTS = /(?:^|[{;])(?:color|background(?:-color|-image)?|opacity|filter|backdrop-filter|mix-blend-mode|--[\w-]+):/m;
function saidBy(css) {
	const own = {};
	const rest = css.replace(FOR_ALL, (_, block) => `{${block.split(";").filter((declaration) => {
		const [, name, value] = /^(--[\w-]+):(.*)$/.exec(declaration) ?? [];
		if (name === void 0 || value === void 0) return true;
		own[name] = value;
		return false;
	}).join(";")}}`);
	return {
		own,
		paints: PAINTS.test(rest)
	};
}
function cannotMeasure(template, css) {
	const { drawn, onPhoto } = drawnWith(template);
	return saidBy(css).paints || onPhoto && drawn.length > 0;
}
function hardToRead$1(template, css, looks) {
	const { drawn, onPhoto } = drawnWith(template);
	const { own, paints } = saidBy(css);
	if (drawn.length === 0 || onPhoto || paints) return null;
	const said = Object.fromEntries(Object.entries(own).map(([name, value]) => [inFace(name), value.replace(/var\((--[\w-]+)\)/g, (typed, other) => Object.hasOwn(own, other) ? `var(${inFace(other)})` : typed)]));
	const hard = /* @__PURE__ */ new Map();
	for (const colour of drawn) for (const on of [false, true]) for (const mode of ["light", "dark"]) {
		const { ok, ratio } = legibility({
			...looks[mode],
			...said
		}, [pairFor(colour, on, own)])[0];
		if (!ok) hard.set([
			colour.what,
			on,
			mode,
			ratio
		].join(" "), {
			what: colour.what,
			on,
			mode,
			ratio
		});
	}
	return [...hard.values()];
}
// src/templates/starters.ts
var dimmer = (t) => {
	const [on, off, was] = [
		t("templateStart.word.on"),
		t("templateStart.word.off"),
		t("templateStart.word.was")
	];
	return `  <face size="wide">
    <row gap="m">
      <dial of="dim" size="l"><icon/></dial>
      <stack gap="none">
        <text size="xl">{if active}{dim}{else}${off}{end}</text>
        <name/>
        <text size="s">{if active}${on}{else}${was} {dim}{end}</text>
      </stack>
    </row>
  </face>
  <face size="small">
    <stack gap="s">
      <row gap="s"><dial of="dim" size="s"><icon size="s"/></dial><text size="l">{if active}{dim}{else}${off}{end}</text></row>
      <name/>
    </stack>
  </face>`;
};
var chart = () => `  <face size="small wide">
    <stack gap="s">
      <row gap="s" align="center"><icon size="s"/><name size="s"/></row>
      <value size="xl" unit="small"/>
      <chart fill="true" range="24h"/>
    </stack>
  </face>`;
function doing$1(t, indent, small = false) {
	const pill = (when, icon, text) => small ? `<text size="s" when="${when}">${text}</text>` : `<chip when="${when}" icon="${icon}">${text}</chip>`;
	const [heating, cooling, idle, off] = [
		t("templateStart.word.heating"),
		t("templateStart.word.cooling"),
		t("templateStart.word.idle"),
		t("templateStart.word.off")
	];
	return [
		pill("active", "local_fire_department", `{if thermostat_mode and thermostat_mode != "heat"}{else}${heating}{end}`),
		pill("active", "ac_unit", `{if thermostat_mode and thermostat_mode = "cool"}${cooling}{end}`),
		pill("active", "tune", "{if thermostat_mode and thermostat_mode != \"heat\" and thermostat_mode != \"cool\"}{thermostat_mode}{end}"),
		pill("not active", "power_settings_new", off),
		pill("not unavailable", "spa", `{if active or not active}{else}${idle}{end}`)
	].map((line) => `${indent}${line}`).join("\n");
}
var ring = (t) => {
	const [now, goal, to] = [
		t("templateStart.word.now"),
		t("templateStart.word.goal"),
		t("templateStart.word.to")
	];
	const measures = "measure_temperature or measure_temperature = 0";
	const number = `{if ${measures}}{measure_temperature:number}°{else}{target_temperature:number}°{end}`;
	const large = `<dial of="target_temperature" size="l">
        <stack gap="none" align="center">
          <text size="l">${number}</text>
          <text size="s">{if ${measures}}${now}{else}${goal}{end}</text>
        </stack>
      </dial>`;
	const toward = (size) => `<text size="${size}" when="not unavailable">${to} {target_temperature:number}°</text>`;
	return `  <face size="small">
    <stack gap="s">
      <name/>
      <row gap="s" align="center" wrap="true">
        <dial of="target_temperature" size="s">
          <text size="s">${number}</text>
        </dial>
        <stack gap="none">
          ${toward("s")}
${doing$1(t, "          ", true)}
        </stack>
      </row>
    </stack>
  </face>
  <face size="wide">
    <row gap="m" align="center">
      ${large}
      <stack gap="s">
        <name/>
        ${toward("m")}
${doing$1(t, "        ")}
      </stack>
    </row>
  </face>`;
};
var PILLS = [
	["measure_temperature", "device_thermostat"],
	["target_temperature", "thermostat"],
	["measure_humidity", "humidity_percentage"],
	["measure_co2", "air"],
	["measure_pm25", "air"],
	["measure_pressure", "air"],
	["measure_luminance", "sunny"],
	["measure_wind_strength", "air"],
	["measure_rain", "rainy"],
	["measure_power", "bolt"],
	["meter_power", "electric_meter"],
	["measure_battery", "battery_5_bar"]
];
var chips = () => `  <face size="small wide">
    <stack gap="m">
      <row gap="s" align="center"><icon size="s" colour="primary"/><name/></row>
      <row gap="s" wrap="true">
${PILLS.map(([name, icon]) => `        <chip icon="${icon}">{${name}}</chip>`).join("\n")}
      </row>
    </stack>
  </face>`;
var photoBar = (t, photo) => {
	const [around, end] = photo ? ["<grid gap=\"m\" columns=\"2\">", "</grid>"] : ["<row gap=\"m\">", "</row>"];
	const face = (size, ratio) => `  <face size="${size}">
    ${around}
      ${photo ? `<image fit="cover" ratio="${ratio}" src="${photo}"/>` : "<icon size=\"xl\"/>"}
      <stack gap="${size === "small" ? "none" : "s"}">
        <name/>
        <value size="l" unit="small"/>
        <value of="measure_power" size="l" unit="small"/>
        <bar/>
        <text size="s">{if measure_distance}{measure_distance}{elif measure_distance.range}{measure_distance.range}{end}</text>
        <text size="s">{if evcharger_charging_state = "plugged_out"}${t("templateStart.word.unplugged")}{elif evcharger_charging_state}${t("templateStart.word.plugged")}{end}</text>
      </stack>
    ${end}
  </face>`;
	return `${face("small", "4:3")}\n${face("wide", "16:9")}`;
};
var plain$2 = () => `  <face size="small">
    <stack gap="s">
      <name size="l"/>
      <value size="l" unit="small"/>
    </stack>
  </face>
  <face size="wide">
    <stack gap="s">
      <name size="l"/>
      <value size="xl" unit="small"/>
    </stack>
  </face>`;
var STARTERS = [
	{
		id: "tpl-start-dimmer",
		name: "templateStart.dimmer",
		kinds: ["light"],
		write: dimmer
	},
	{
		id: "tpl-start-chart",
		name: "templateStart.chart",
		kinds: ["sensor"],
		write: chart
	},
	{
		id: "tpl-start-ring",
		name: "templateStart.ring",
		kinds: ["climate"],
		write: ring
	},
	{
		id: "tpl-start-chips",
		name: "templateStart.chips",
		kinds: ["multi", "climate"],
		write: chips
	},
	{
		id: "tpl-start-photo",
		name: "templateStart.photo",
		kinds: [
			"car",
			"charger",
			"tank"
		],
		write: photoBar
	},
	{
		id: "tpl-start-plain",
		name: "templateStart.plain",
		kinds: ["any"],
		write: plain$2
	}
].map(({ id, name, kinds }) => ({
	id,
	name,
	kinds
}));
Object.freeze({
	theme: "rustig",
	seed: null,
	mode: "auto"
});
BUILT_IN.find((file) => file.id === "helder");
BUILT_IN.find((file) => file.id === "rustig");
var keepsSeed = (file) => file.seed !== null && !file.userSeed;
var shownSeed = (file, chosen) => keepsSeed(file) ? file.seed : chosen ?? file.seed;
// src/theme/css/lines.ts
var WHOLE_BLOCKS_FROM = 2;
function cssLines(text, version = 1) {
	const without = (list) => linesWithout(text, list, version, version >= WHOLE_BLOCKS_FROM);
	const never = without("wide");
	return {
		never,
		notYet: new Set([...without("narrow")].filter((line) => !never.has(line)))
	};
}
function linesWithout(text, list, version, blocks) {
	const messages = sanitizeCss(text, {
		list,
		keyframes: "k",
		version,
		assets: NAMED_ASSETS
	}).messages.filter((message) => message.kind !== "important");
	return /* @__PURE__ */ new Set([...messages.map((message) => message.line), ...blocks ? inBlocksLeftOut(text, messages) : []]);
}
var BETWEEN = [
	"space",
	"semicolon",
	"{",
	"}"
];
var bare$1 = (typed) => typed.replace(/[^\w-]+/g, "");
function inBlocksLeftOut(text, messages) {
	const refused = /* @__PURE__ */ new Map();
	for (const { line, detail } of messages) {
		if (!/^[:@]/.test(detail)) continue;
		const own = detail[0] + bare$1(detail);
		const known = refused.get(line);
		if (known) known.push(own);
		else refused.set(line, [own]);
	}
	const isRefused = (line, name) => refused.get(line)?.some((detail) => name.startsWith(detail)) === true;
	const leftOut = (head, inKeyframes) => {
		const first = head.find((token) => token.type !== "space");
		if (!first || inKeyframes) return false;
		if (first.type === "at") return isRefused(first.line, `@${bare$1(first.value.toLowerCase())}`);
		const selectors = [[]];
		for (const token of head) if (token.type === "comma") selectors.push([]);
		else if (token.type !== "space" || selectors.at(-1).length > 0) selectors.at(-1).push(token);
		return selectors.every((own) => own[0]?.type !== "colon" || isRefused(own[0].line, `:${bare$1(own.map((token) => token.value).join(""))}`));
	};
	const lines = [];
	const open = [];
	let head = [];
	for (const token of tokenize(text)) {
		const around = open.at(-1);
		if (around?.out && !BETWEEN.includes(token.type)) lines.push(token.line);
		if (token.type === "{") {
			open.push({
				out: around?.out === true || leftOut(head, around?.keyframes === true),
				keyframes: head.some(({ type, value }) => type === "at" && value.toLowerCase() === "keyframes")
			});
			head = [];
		} else if (token.type === "}" || token.type === "semicolon") {
			if (token.type === "}") open.pop();
			head = [];
		} else head.push(token);
	}
	return lines;
}
// src/theme/live-looks.ts
var PARTS = {
	sky: 9,
	season: 14,
	value: 20,
	weather: 1,
	lamp: 1
};
var MOST$3 = 64;
var spread = (count) => Array.from({ length: Math.min(count, MOST$3) }, (_, at) => count <= MOST$3 ? at : Math.round(at * (count - 1) / 63));
var LAMPS = Array.from({ length: 24 }, (_, at) => at * 15).flatMap((hue) => [
	0,
	1,
	2
].map((strength) => ({
	hue,
	strength
})));
var momentsOf = ({ source }) => source === "lamp" ? LAMPS : LIVE_MOMENTS[source].map((moment) => ({
	from: moment,
	to: moment,
	share: 0
}));
function betweenOf({ source }) {
	const moments = LIVE_MOMENTS[source];
	const parts = PARTS[source];
	return moments.flatMap((from, at) => {
		const to = moments[at + 1] ?? (source === "value" ? null : moments[0]);
		return to === null ? [] : Array.from({ length: parts - 1 }, (_, step) => ({
			from,
			to,
			share: (step + 1) / parts
		}));
	});
}
var alone = (sources, standsOf) => sources.flatMap(([key, value]) => standsOf(value).map((stand) => ({ [key]: stand })));
function ofLamps(lamps) {
	if (lamps.length === 0) return [];
	const apart = lamps.length > 1 ? alone(lamps, momentsOf) : [];
	return [...LAMPS.map((stand) => Object.fromEntries(lamps.map(([key]) => [key, stand]))), ...spread(apart.length).map((at) => apart[at])];
}
function together(sources) {
	if (sources.length < 2) return [];
	const all = sources.map(([key, value]) => [key, momentsOf(value)]);
	return spread(all.reduce((count, [, { length }]) => count * length, 1)).map((which) => {
		let rest = which;
		return Object.fromEntries(all.map(([key, moments]) => {
			const at = rest % moments.length;
			rest = Math.floor(rest / moments.length);
			return [key, moments[at]];
		}));
	});
}
function* eachLiveLook(style, settings, live) {
	const { seed } = live;
	const values = Object.entries(followedIn(live, style, settings.mode));
	const sources = [...new Map([...seed ? [seed] : [], ...values.map(([, value]) => value)].map((value) => [sourceKey(value), value]))];
	const isLamp = ([, { source }]) => source === "lamp";
	const known = /* @__PURE__ */ new Map();
	const lookOf = (seeds) => {
		const key = JSON.stringify(seeds);
		if (!known.has(key)) known.set(key, computeLook(style, settings, false, { seed: seeds }));
		return known.get(key);
	};
	const stepOf = (stands) => {
		const base = seed && stands[sourceKey(seed)];
		const seeds = !base ? [] : "hue" in base ? [[lampSeed(base), 1]] : seedBetween(seed, base);
		const moving = values.flatMap(([name, value]) => {
			const stand = stands[sourceKey(value)];
			return stand && ("hue" in stand || [stand.from, stand.to].some((moment) => Object.hasOwn(value.colours, moment))) ? [{
				name,
				colours: value.colours,
				stand
			}] : [];
		});
		if (seeds.length + moving.length === 0) return null;
		const bare = lookOf(seeds);
		const shown = moving.map(({ name, colours, stand }) => {
			const still = bare[`--${name}`];
			if ("hue" in stand) return [name, lampValue(name, stand, bare)];
			const at = (moment) => colours[moment] ?? still;
			return [name, mixGround(at(stand.from), at(stand.to), stand.share, bare)];
		});
		return {
			seeds,
			values: Object.fromEntries(shown),
			lamp: [base, ...moving.map(({ stand }) => stand)].some((stand) => stand !== void 0 && "hue" in stand)
		};
	};
	const between = alone(sources, betweenOf);
	const had = /* @__PURE__ */ new Set();
	for (const stands of [
		...alone(sources.filter((source) => !isLamp(source)), momentsOf),
		...ofLamps(sources.filter(isLamp)),
		...spread(between.length).map((at) => between[at]),
		...together(sources)
	]) {
		const step = stepOf(stands);
		const colours = JSON.stringify(step);
		if (!step || had.has(colours)) continue;
		had.add(colours);
		const { seeds, values: own, lamp } = step;
		yield {
			asked: {
				...lookOf(seeds),
				...Object.fromEntries(Object.entries(own).map(([name, value]) => [`--${name}`, value]))
			},
			shown: () => liveStep({
				style,
				settings,
				dark: false,
				live: {
					seed: seeds,
					values: own
				},
				lamp
			})?.tokens ?? null
		};
	}
}
var liveLooks = (...given) => [...eachLiveLook(...given)];
// src/files/index.ts
var TYPES$1 = {
	photo: [
		"image/webp",
		"image/jpeg",
		"image/png"
	],
	font: ["font/woff2"],
	icon: ["image/svg+xml"]
};
var isText = (value) => typeof value === "string";
var isKind = (value) => isText(value) && Object.hasOwn(TYPES$1, value);
var isType = (kind, value) => TYPES$1[kind].includes(value);
// src/theme/bytes.ts
var CRC_TABLE$1 = Int32Array.from({ length: 256 }, (_, n) => {
	let c = n;
	for (let k = 0; k < 8; k += 1) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
	return c >>> 0;
});
var AT_ONCE = 32768;
function crc32$1(bytes) {
	let crc = -1;
	for (let at = 0; at < bytes.length; at += 1) crc = CRC_TABLE$1[(crc ^ bytes[at]) & 255] ^ crc >>> 8;
	return ~crc >>> 0;
}
function toBase64$1(bytes) {
	const letters = [];
	for (let at = 0; at < bytes.length; at += AT_ONCE) letters.push(String.fromCharCode(...bytes.subarray(at, at + AT_ONCE)));
	return btoa(letters.join(""));
}
function fromBase64$1(text) {
	try {
		const letters = atob(text);
		const bytes = new Uint8Array(letters.length);
		for (let i = 0; i < letters.length; i += 1) bytes[i] = letters.charCodeAt(i);
		return bytes;
	} catch {
		return null;
	}
}
var toBase64Url$1 = (bytes) => toBase64$1(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
var fromBase64Url$1 = (text) => fromBase64$1(text.replace(/-/g, "+").replace(/_/g, "/"));
// src/theme/package-file.ts
var PACK_LIMITS = {
	bytes: 262144,
	whole: INCOMING_LIMITS.bytes,
	templates: 20,
	templateBytes: TEMPLATE_LIMITS.textBytes,
	files: INCOMING_LIMITS.files,
	codeIcon: 8192,
	codeIcons: 32768,
	codeLength: 262144,
	unpacked: 1048576,
	fileLength: 12582912
};
var PACK_FORMAT = 3;
var TEMPLATES_VERSION = 1;
var CRC = /^[0-9a-f]{8}$/;
var THEME_KEYS = [
	"format",
	"id",
	"name",
	"maker",
	"base",
	"seed",
	"userSeed",
	"knobs",
	"app",
	"values",
	"css"
];
var FOR_KINDS = [...TEMPLATE_KINDS, "any"];
var isRecord$2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var sizeOf = (value) => new TextEncoder().encode(JSON.stringify(value)).length;
var packCrc = (bytes) => crc32$1(bytes).toString(16).padStart(8, "0");
var heldBy = (text) => Math.floor(text.length * 3 / 4) - /=*$/.exec(text.slice(-2))[0].length;
function others(raw, known, at, dropped) {
	dropped.push(...Object.keys(raw).filter((key) => !known.includes(key)).map((key) => `${at}.${key}`));
}
var isUse = (kind, use, came) => FOR_KINDS.includes(kind) && (use === false || isTemplateId(use) && (isStarterId(use) || came(use)));
function readTemplates(raw, dropped) {
	if (raw === void 0) return void 0;
	const version = isRecord$2(raw) ? raw["version"] : void 0;
	if (!isRecord$2(raw) || !Number.isInteger(version) || version < 1) {
		dropped.push("templates");
		return;
	}
	if (version !== TEMPLATES_VERSION) return "too-new";
	others(raw, [
		"version",
		"items",
		"kinds"
	], "templates", dropped);
	const { items: list = [], kinds: chosen = {} } = raw;
	if (!Array.isArray(list)) dropped.push("templates.items");
	if (!isRecord$2(chosen)) dropped.push("templates.kinds");
	const items = [];
	(Array.isArray(list) ? list : []).forEach((item, i) => {
		const { id, text } = isRecord$2(item) ? item : {};
		const at = `templates.items.${typeof id === "string" ? id : i}`;
		if (!(isTemplateId(id) && !isStarterId(id) && typeof text === "string" && new TextEncoder().encode(text).length <= PACK_LIMITS.templateBytes) || items.length >= PACK_LIMITS.templates || items.some((other) => other.id === id)) {
			dropped.push(at);
			return;
		}
		items.push({
			id,
			text
		});
		others(item, ["id", "text"], at, dropped);
	});
	const kinds = Object.fromEntries(Object.entries(isRecord$2(chosen) ? chosen : {}).filter(([kind, use]) => {
		const good = isUse(kind, use, (id) => items.some((item) => item.id === id));
		if (!good) dropped.push(`templates.kinds.${kind}`);
		return good;
	}));
	return items.length + Object.keys(kinds).length > 0 ? {
		items,
		kinds
	} : void 0;
}
function readFiles(raw, embedded, dropped) {
	const list = Array.isArray(raw) ? raw : [];
	if (raw !== void 0 && !Array.isArray(raw)) dropped.push("files");
	if (list.length > PACK_LIMITS.files) return "too-big";
	const files = /* @__PURE__ */ new Map();
	for (const [i, line] of list.entries()) {
		const { name, kind, type, bytes, crc } = isRecord$2(line) ? line : {};
		const at = `files.${isFileName(name) ? name : i}`;
		if (!(isFileName(name) && isKind(kind) && isType(kind, type) && Number.isSafeInteger(bytes) && bytes > 0 && typeof crc === "string" && CRC.test(crc)) || files.has(name)) {
			dropped.push(at);
			continue;
		}
		if (bytes > FILE_LIMITS[kind]) return "too-big";
		files.set(name, {
			name,
			kind,
			type,
			bytes,
			crc
		});
		others(line, [
			"name",
			"kind",
			"type",
			"bytes",
			"crc"
		], at, dropped);
	}
	if (embedded !== void 0 && !isRecord$2(embedded)) dropped.push("embedded");
	const contents = Object.entries(isRecord$2(embedded) ? embedded : {});
	if (contents.reduce((sum, [, text]) => sum + (typeof text === "string" ? heldBy(text) : 0), 0) > PACK_LIMITS.whole) return "too-big";
	const kept = /* @__PURE__ */ new Map();
	for (const [name, text] of contents) {
		const line = files.get(name);
		const bytes = line && typeof text === "string" && heldBy(text) === line.bytes ? fromBase64$1(text) : null;
		if (bytes && bytes.length === line.bytes && packCrc(bytes) === line.crc) kept.set(name, bytes);
		else dropped.push(`embedded.${name}`);
	}
	return {
		files: [...files.values()],
		bytes: kept
	};
}
var refused = (reason) => ({
	ok: false,
	reason
});
var onlyTheme = (parsed) => parsed.ok ? {
	ok: true,
	pack: {
		theme: parsed.file,
		files: [],
		bytes: /* @__PURE__ */ new Map()
	},
	dropped: parsed.dropped
} : parsed;
function parsePack(raw) {
	try {
		if (!isRecord$2(raw) || raw["format"] !== PACK_FORMAT) return onlyTheme(parseThemeFile(raw));
		const { live: follows, templates: own, files: lines, embedded, ...rest } = raw;
		if (sizeOf({
			...raw,
			embedded: void 0
		}) > PACK_LIMITS.bytes) return refused("too-big");
		const theme = parseThemeFile({
			...rest,
			format: 2
		});
		if (!theme.ok) return theme;
		const { dropped } = theme;
		const live = readLive(follows, dropped);
		const templates = readTemplates(own, dropped);
		if (templates === "too-new") return refused("too-new");
		const files = readFiles(lines, embedded, dropped);
		if (files === "too-big") return refused("too-big");
		return {
			ok: true,
			pack: {
				theme: written$5(theme.file),
				...live ? { live } : {},
				...templates ? { templates } : {},
				...files
			},
			dropped
		};
	} catch {
		return refused("not-a-theme");
	}
}
var hasTemplates$1 = ({ templates }) => templates !== void 0 && templates.items.length + Object.keys(templates.kinds).length > 0;
function packFormat(pack) {
	if (pack.files.length > 0 || hasTemplates$1(pack) || liveCount(pack.live) > 0 || themeAssets(pack.theme).length > 0) return PACK_FORMAT;
	return written$5(pack.theme).format;
}
var packApp = (pack) => packFormat(pack) === PACK_FORMAT ? "1.9.0" : minimumApp(pack.theme);
function codeIcons(files) {
	let room = PACK_LIMITS.codeIcons;
	return new Set(files.filter(({ kind, bytes }) => {
		const fits = kind === "icon" && bytes <= PACK_LIMITS.codeIcon && bytes <= room;
		if (fits) room -= bytes;
		return fits;
	}).map(({ name }) => name));
}
var only = (raw, keep) => Object.fromEntries(Object.entries(raw).filter(([key, value]) => keep(key, value)));
var INSIDE = {
	knobs: (knobs) => only(knobs, isKnob),
	values: (values) => Object.fromEntries(Object.entries(values).flatMap(([layer, own]) => VALUE_LAYERS.includes(layer) && isRecord$2(own) ? [[layer, only(own, isThemeValue)]] : [])),
	css: (css) => only(css, (key) => key === "version" || key === "text")
};
var themeOnly = (theme) => Object.fromEntries(Object.entries(theme).flatMap(([key, part]) => THEME_KEYS.includes(key) ? [[key, isRecord$2(part) && Object.hasOwn(INSIDE, key) ? INSIDE[key](part) : part]] : []));
function writtenPack(pack, embed) {
	const theme = themeOnly(pack.theme);
	if (packFormat({
		...pack,
		theme
	}) !== PACK_FORMAT) return { ...written$5(theme) };
	const { templates, files, bytes } = pack;
	const live = readLive(pack.live);
	const icons = embed === "icons" ? codeIcons(files) : null;
	const contents = embed === "none" ? [] : files.flatMap(({ name }) => {
		const held = icons === null || icons.has(name) ? bytes.get(name) : void 0;
		return held ? [[name, toBase64$1(held)]] : [];
	});
	return {
		...written$5(theme),
		format: PACK_FORMAT,
		...live ? { live } : {},
		...templates && hasTemplates$1(pack) ? { templates: {
			version: TEMPLATES_VERSION,
			items: templates.items.map(({ id, text }) => ({
				id,
				text
			})),
			kinds: Object.fromEntries(Object.entries(templates.kinds).filter(([kind, use]) => isUse(kind, use, () => true)))
		} } : {},
		...files.length > 0 ? { files: files.map(({ name, kind, type, bytes: size, crc }) => ({
			name,
			kind,
			type,
			bytes: size,
			crc
		})) } : {},
		...contents.length > 0 ? { embedded: Object.fromEntries(contents) } : {}
	};
}
var packText = (pack) => `${JSON.stringify(writtenPack(pack, "all"), null, 2)}\n`;
function fromPackText(text) {
	if (text.length > PACK_LIMITS.fileLength) return refused("too-big");
	try {
		const raw = JSON.parse(text);
		if (text.length > LIMITS_LOOKS.fileBytes * 2 && !(isRecord$2(raw) && Number.isInteger(raw["format"]) && raw["format"] >= PACK_FORMAT)) return refused("too-big");
		return parsePack(raw);
	} catch {
		return refused("not-a-theme");
	}
}
// src/theme/inflate.ts
function steps(first, codes, each) {
	let from = first;
	return Array.from({ length: codes }, (_, code) => {
		const step = {
			from,
			bits: Math.max(0, Math.floor(code / each) - 1)
		};
		from += 1 << step.bits;
		return step;
	});
}
var LENGTHS = [...steps(3, 28, 4), {
	from: 258,
	bits: 0
}];
var DISTANCES = steps(1, 30, 2);
var LONGEST_CODE = 15;
var LENGTH_ORDER = [
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
];
var Wrong = class extends Error {};
var TooMuch = class extends Error {};
var wrong = () => {
	throw new Wrong();
};
function tableOf(lengths, lone) {
	const counts = /* @__PURE__ */ new Uint16Array(16);
	for (const length of lengths) counts[length] += 1;
	counts[0] = 0;
	let room = 1;
	let longest = 0;
	const starts = [0, 0];
	for (let length = 1; length <= LONGEST_CODE; length += 1) {
		const count = counts[length];
		room = room * 2 - count;
		if (room < 0) wrong();
		if (count > 0) longest = length;
		starts.push(starts[length] + count);
	}
	if (room > 0 && !(lone && longest <= 1)) wrong();
	const symbols = new Uint16Array(lengths.length);
	lengths.forEach((length, symbol) => {
		if (length > 0) {
			symbols[starts[length]] = symbol;
			starts[length] += 1;
		}
	});
	return {
		counts,
		symbols
	};
}
var fixedLength = (symbol) => symbol < 144 ? 8 : symbol < 256 ? 9 : symbol < 280 ? 7 : 8;
var fixed = null;
var fixedTables = () => fixed ??= {
	letters: tableOf(Array.from({ length: 288 }, (_, symbol) => fixedLength(symbol)), false),
	distances: tableOf(Array.from({ length: 32 }, () => 5), false)
};
function unpack(bytes, limit) {
	let out = new Uint8Array(Math.min(limit, bytes.length * 4));
	let size = 0;
	let at = 0;
	const bit = () => {
		const byte = bytes[at >> 3];
		if (byte === void 0) return wrong();
		const value = byte >> (at & 7) & 1;
		at += 1;
		return value;
	};
	const bits = (count) => {
		let value = 0;
		for (let i = 0; i < count; i += 1) value |= bit() << i;
		return value;
	};
	const symbolIn = ({ counts, symbols }) => {
		let code = 0;
		let first = 0;
		let index = 0;
		for (let length = 1; length <= LONGEST_CODE; length += 1) {
			code |= bit();
			const count = counts[length];
			if (code - first < count) return symbols[index + code - first];
			index += count;
			first = first + count << 1;
			code <<= 1;
		}
		return wrong();
	};
	const grow = (more) => {
		if (size + more > limit) throw new TooMuch();
		if (size + more <= out.length) return;
		const larger = new Uint8Array(Math.min(limit, Math.max(size + more, out.length * 2)));
		larger.set(out.subarray(0, size));
		out = larger;
	};
	const kept = () => {
		at = at + 7 & -8;
		const length = bits(16);
		if ((bits(16) ^ length) !== 65535) wrong();
		const from = at >> 3;
		if (from + length > bytes.length) wrong();
		grow(length);
		out.set(bytes.subarray(from, from + length), size);
		size += length;
		at += length * 8;
	};
	const ownTables = () => {
		const letters = bits(5) + 257;
		const distances = bits(5) + 1;
		const given = bits(4) + 4;
		if (letters > 286 || distances > DISTANCES.length) wrong();
		const short = LENGTH_ORDER.map(() => 0);
		for (let i = 0; i < given; i += 1) short[LENGTH_ORDER[i]] = bits(3);
		const table = tableOf(short, false);
		const lengths = [];
		while (lengths.length < letters + distances) {
			const symbol = symbolIn(table);
			if (symbol < 16) {
				lengths.push(symbol);
				continue;
			}
			const again = symbol === 16 ? lengths.at(-1) ?? wrong() : 0;
			const times = symbol === 16 ? 3 + bits(2) : symbol === 17 ? 3 + bits(3) : 11 + bits(7);
			for (let i = 0; i < times; i += 1) lengths.push(again);
		}
		if (lengths.length > letters + distances || lengths[256] === 0) wrong();
		return {
			letters: tableOf(lengths.slice(0, letters), true),
			distances: tableOf(lengths.slice(letters), true)
		};
	};
	const coded = ({ letters, distances }) => {
		for (;;) {
			const symbol = symbolIn(letters);
			if (symbol === 256) return;
			if (symbol < 256) {
				grow(1);
				out[size] = symbol;
				size += 1;
				continue;
			}
			const long = LENGTHS[symbol - 256 - 1] ?? wrong();
			const length = long.from + bits(long.bits);
			const far = DISTANCES[symbolIn(distances)] ?? wrong();
			const distance = far.from + bits(far.bits);
			if (distance > size) wrong();
			grow(length);
			for (let i = 0; i < length; i += 1) {
				out[size] = out[size - distance];
				size += 1;
			}
		}
	};
	for (let last = 0; last === 0;) {
		last = bit();
		const kind = bits(2);
		if (kind === 0) kept();
		else if (kind === 1) coded(fixedTables());
		else if (kind === 2) coded(ownTables());
		else wrong();
	}
	while ((at & 7) !== 0) if (bit() !== 0) wrong();
	if (at >> 3 !== bytes.length) wrong();
	return out.slice(0, size);
}
function unpacked(bytes, limit) {
	try {
		return unpack(bytes, limit);
	} catch (error) {
		if (error instanceof TooMuch) return "too-big";
		if (error instanceof Wrong) return "damaged";
		throw error;
	}
}
function inflate(bytes, limit) {
	const out = unpacked(bytes, limit);
	return typeof out === "string" ? null : out;
}
// src/theme/deflate.ts
var WINDOW = 32768;
var MOST$2 = 258;
var LEAST = 3;
var TRIES = 128;
var NEAR = 8192;
var HASHES = 32768;
function turned(code, count) {
	let out = 0;
	for (let i = 0; i < count; i += 1) out |= (code >> i & 1) << count - 1 - i;
	return out;
}
var LETTER_CODES = Array.from({ length: 288 }, (_, symbol) => {
	const count = fixedLength(symbol);
	return {
		code: turned(symbol < 144 ? 48 + symbol : symbol < 256 ? 400 + symbol - 144 : symbol < 280 ? symbol - 256 : 192 + symbol - 280, count),
		count
	};
});
function codeFor(list, value) {
	let code = list.length - 1;
	while (list[code].from > value) code -= 1;
	return code;
}
var LENGTH_CODES = Uint8Array.from({ length: 259 }, (_, length) => length < LEAST ? 0 : codeFor(LENGTHS, length));
function deflate(bytes) {
	const out = new Uint8Array(Math.ceil((bytes.length * 9 + 10) / 8));
	let size = 0;
	let held = 0;
	let waiting = 0;
	const put = (value, count) => {
		held |= value << waiting;
		waiting += count;
		while (waiting >= 8) {
			out[size] = held & 255;
			size += 1;
			held >>>= 8;
			waiting -= 8;
		}
	};
	const symbol = (value) => {
		const { code, count } = LETTER_CODES[value];
		put(code, count);
	};
	const latest = new Int32Array(HASHES).fill(-1);
	const before = new Int32Array(WINDOW);
	const hashAt = (at) => (bytes[at] << 10 ^ bytes[at + 1] << 5 ^ bytes[at + 2]) & 32767;
	const remember = (at) => {
		if (at + LEAST > bytes.length) return;
		const hash = hashAt(at);
		before[at % WINDOW] = latest[hash];
		latest[hash] = at;
	};
	const find = (at) => {
		const most = Math.min(MOST$2, bytes.length - at);
		let length = 0;
		let distance = 0;
		if (most < LEAST) return {
			length,
			distance
		};
		let from = latest[hashAt(at)];
		for (let tries = TRIES; tries > 0 && from >= 0 && at - from <= WINDOW && length < most; tries -= 1) {
			if (bytes[from + length] === bytes[at + length]) {
				let same = 0;
				while (same < most && bytes[from + same] === bytes[at + same]) same += 1;
				if (same > length) {
					length = same;
					distance = at - from;
				}
			}
			from = before[from % WINDOW];
		}
		return length < LEAST || length === LEAST && distance > NEAR ? {
			length: 0,
			distance: 0
		} : {
			length,
			distance
		};
	};
	put(1, 1);
	put(1, 2);
	let found = find(0);
	for (let at = 0; at < bytes.length;) {
		remember(at);
		const next = at + 1 < bytes.length ? find(at + 1) : {
			length: 0,
			distance: 0
		};
		if (found.length === 0 || next.length > found.length) {
			symbol(bytes[at]);
			at += 1;
			found = next;
			continue;
		}
		const long = LENGTH_CODES[found.length];
		symbol(257 + long);
		put(found.length - LENGTHS[long].from, LENGTHS[long].bits);
		const far = codeFor(DISTANCES, found.distance);
		put(turned(far, 5), 5);
		put(found.distance - DISTANCES[far].from, DISTANCES[far].bits);
		for (let i = 1; i < found.length; i += 1) remember(at + i);
		at += found.length;
		found = find(at);
	}
	symbol(256);
	put(0, 7);
	return out.slice(0, size);
}
// src/theme/share-code.ts
var LATEST_CODE = 2;
var PACK_CODE = 3;
var CODE$1 = /^EH(\d+)\.([A-Za-z0-9_-]+)\.([0-9a-z]+)$/;
var textOf$2 = (shown) => new TextEncoder().encode(JSON.stringify(shown));
var codeOf$1 = (format, text, held = text) => `EH${format}.${toBase64Url$1(held)}.${crc32$1(text).toString(36)}`;
function toPackCode(pack) {
	const shown = writtenPack(pack, "icons");
	const format = shown["format"];
	const text = textOf$2(shown);
	return codeOf$1(format, text, format === PACK_CODE ? deflate(text) : text);
}
function bytesIn(written) {
	const bytes = fromBase64Url$1(written);
	return bytes && toBase64Url$1(bytes) === written ? bytes : null;
}
function heldIn(bytes, format, check) {
	if (crc32$1(bytes).toString(36) !== check) return null;
	try {
		const raw = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
		return typeof raw === "object" && raw !== null && raw["format"] !== format ? null : { raw };
	} catch {
		return null;
	}
}
var DAMAGED = {
	ok: false,
	reason: "damaged"
};
function fromShareCode(text) {
	const code = text.replace(/\s+/g, "");
	if (code.length > LIMITS_LOOKS.fileBytes * 2) return {
		ok: false,
		reason: "too-big"
	};
	const match = CODE$1.exec(code);
	if (!match) return {
		ok: false,
		reason: /^EH\d+\./.test(code) ? "damaged" : "not-a-theme"
	};
	const format = Number(match[1]);
	if (format > LATEST_CODE) return {
		ok: false,
		reason: "too-new"
	};
	if (format !== 1 && format !== 2) return {
		ok: false,
		reason: "not-a-theme"
	};
	const bytes = bytesIn(match[2]);
	const held = bytes && heldIn(bytes, format, match[3]);
	return held ? parseThemeFile(held.raw) : DAMAGED;
}
function asCode(parsed) {
	if (!parsed.ok) return parsed;
	const { pack, dropped } = parsed;
	const icons = codeIcons(pack.files);
	const gone = [...pack.bytes.keys()].filter((name) => !icons.has(name));
	if (gone.length === 0) return parsed;
	return {
		ok: true,
		pack: {
			...pack,
			bytes: new Map([...pack.bytes].filter(([name]) => icons.has(name)))
		},
		dropped: [...dropped, ...gone.map((name) => `embedded.${name}`)]
	};
}
function fromPackCode(text) {
	const code = text.replace(/\s+/g, "");
	const format = Number(/^EH(\d+)\./.exec(code)?.[1] ?? 0);
	if (format > PACK_CODE) return {
		ok: false,
		reason: "too-new"
	};
	if (format < PACK_CODE) {
		const theme = fromShareCode(code);
		return theme.ok ? onlyTheme(theme) : theme;
	}
	if (code.length > PACK_LIMITS.codeLength) return {
		ok: false,
		reason: "too-big"
	};
	const match = CODE$1.exec(code);
	const packed = match && bytesIn(match[2]);
	if (!packed) return DAMAGED;
	const bytes = unpacked(packed, PACK_LIMITS.unpacked);
	if (typeof bytes === "string") return {
		ok: false,
		reason: bytes
	};
	const held = heldIn(bytes, format, match[3]);
	return held ? asCode(parsePack(held.raw)) : DAMAGED;
}
styleOf(BUILT_IN[0]);
// src/theme/css/text-hash.ts
function textHash(text) {
	let one = 3735928559;
	let two = 1103547991;
	for (let at = 0; at < text.length; at += 1) {
		const code = text.charCodeAt(at);
		one = Math.imul(one ^ code, 2654435761);
		two = Math.imul(two ^ code, 1597334677);
	}
	const mixed = (a, b) => Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909);
	one = mixed(one, two);
	two = mixed(two, one);
	return ((two & 2097151) * 2 ** 32 + (one >>> 0)).toString(36);
}
// src/ui/own-css.ts
var EMPTY = Object.freeze({
	dashboard: "",
	rest: ""
});
Object.freeze({
	...EMPTY,
	effects: EMPTY,
	plain: EMPTY,
	free: NOTHING_FREE,
	version: 0,
	key: "",
	pictures: [],
	house: false,
	heavy: false,
	moves: false
});
Object.freeze({
	free: NOTHING_FREE,
	version: 0,
	cssKey: "",
	house: false,
	calm: false,
	boxes: false,
	fell: /* @__PURE__ */ new Set(),
	report: () => {}
});
Object.freeze({
	address: null,
	id: null
});
var styleKeys = /* @__PURE__ */ new WeakMap();
function coloursKey(style, seed, mode, photos = "") {
	if (!styleKeys.has(style)) styleKeys.set(style, textHash(JSON.stringify(style)));
	return textHash(`${styleKeys.get(style)} ${seed} ${mode}${photos === "" ? "" : ` ${photos}`}`);
}
KIND_STATES.map((name) => name.slice(5)).filter((kind) => kind !== "camera");
// src/ui/model/backdrop-view.ts
var looks = /* @__PURE__ */ new Map();
var REMEMBERED = 16;
function coloursOn(style, seed, mode, own = null) {
	const section = own !== null && isValidSeed(own) ? own : null;
	const key = `${coloursKey(style, seed, mode)} ${section ?? ""}`;
	const tokens = looks.get(key) ?? {
		...computeLook(style, {
			seed,
			mode,
			density: "comfortable"
		}, false),
		...section === null ? {} : sectionLook(style, section, mode)
	};
	looks.delete(key);
	looks.set(key, tokens);
	if (looks.size > REMEMBERED) looks.delete(looks.keys().next().value);
	return tokens;
}
var veils = /* @__PURE__ */ new WeakMap();
function veilUnder(map, tokens, under) {
	const ofPhoto = veils.get(map) ?? /* @__PURE__ */ new WeakMap();
	veils.set(map, ofPhoto);
	const known = ofPhoto.get(tokens) ?? /* @__PURE__ */ new Map();
	ofPhoto.set(tokens, known);
	if (!known.has(under)) known.set(under, weakestVeil(map, tokens, pairsOn(under, tokens), layerOf(under)));
	return known.get(under);
}
(/* @__PURE__ */ new Uint8Array(6)).fill(255);
var [INK, FAINT] = [rustigExpressive.system["frame-fg-dark"], Number(rustigExpressive.system["frame-glow-most"])];
var [WHITE, BLACK] = [{
	r: 1,
	g: 1,
	b: 1,
	a: 1
}, {
	r: 0,
	g: 0,
	b: 0,
	a: 1
}];
var alarmVeil = Number(rustigExpressive.system["frame-alarm-veil"]);
mix(BLACK, alarmVeil, WHITE, 1 - alarmVeil);
// src/ui/model/theme-photo.ts
function valueOf(style, mode, name) {
	const raw = style.values?.[mode]?.[name] ?? style.values?.both?.[name];
	const entry = entryOf(name);
	return raw === void 0 || !entry ? null : checkValue(entry.kind, raw);
}
function themePhoto(style, mode) {
	const file = valueOf(style, mode, "page-photo");
	if (file === null || assetName(file) === null) return null;
	const chosen = /^(\d+(?:\.\d+)?)%$/.exec(valueOf(style, mode, "page-veil") ?? "");
	return {
		file,
		veil: chosen ? Number(chosen[1]) : null
	};
}
var ofCss = /* @__PURE__ */ new WeakMap();
function cssPhotos(css) {
	if (css.version < 2 || !css.text.includes("page-backdrop")) return [];
	const known = ofCss.get(css);
	if (known) return known;
	const { dashboard, effects, plain } = sanitizeCss(css.text, {
		list: "wide",
		keyframes: "k",
		version: css.version,
		assets: NAMED_ASSETS
	});
	const rules = [...`${dashboard}${effects.dashboard}${plain.dashboard}`.matchAll(/([^{}]*)\{([^{}]*)\}/g)].filter(([, selector]) => /::part\([^)]*page-backdrop/.test(selector));
	const found = [...new Set(rules.flatMap(([, , body]) => assetsIn(body.replace(/(?:^|;)\s*(?:-webkit-)?mask[^;]*/g, ""))))].map((name) => `asset:${name}`);
	ofCss.set(css, found);
	return found;
}
function veilTooWeak(file, seed, mode, light) {
	const style = styleOf(file);
	const own = themePhoto(style, mode);
	const maps = (own ? [own.file] : file.css ? cssPhotos(file.css) : []).map(light).filter((map) => map !== null);
	if (maps.length === 0) return false;
	const tokens = coloursOn(own ? overPhoto(style) : style, seed, mode);
	if (pairsOn("page", tokens).length === 0) return false;
	const chosen = own ? own.veil : 0;
	return maps.some((map) => {
		const least = veilUnder(map, tokens, "page");
		return least === null || chosen !== null && chosen < least;
	});
}
new Map(LISTED_NAMES.map((name, index) => [name, index]));
var looksOf$1 = (file, seed, mode) => looksOnPage(styleOf(file), mode).map((style) => computeLook(style, {
	seed,
	mode,
	density: "comfortable"
}, false));
var VEIL = "page-veil";
var MODES = ["light", "dark"];
var NO_LIGHT = () => null;
function hardToRead(file, seed, mode) {
	const own = Object.keys(ownLayers(file.values, mode).components);
	const poor = looksOf$1(file, seed, mode).flatMap((tokens) => legibility(tokens, pairsFor(tokens, own)).filter(({ ok }) => !ok).map(({ id }) => id));
	return [...new Set(poor)].map((id) => ({
		mode,
		id
	}));
}
var veilChosen = (file, mode) => themePhoto(styleOf(file), mode)?.veil ?? null;
function poorList(file, seed, light = NO_LIGHT) {
	const weak = MODES.filter((mode) => veilTooWeak(file, seed, mode, light));
	const veiled = weak.find((mode) => veilChosen(file, mode) !== null) ?? weak[0];
	return [...MODES.flatMap((mode) => hardToRead(file, seed, mode)), ...veiled ? [{
		mode: veiled,
		id: VEIL
	}] : []];
}
var dangerClear = (file, seed, pictures = () => []) => ["light", "dark"].every((mode) => {
	const looks = looksOf$1(file, seed, mode);
	const { components } = ownLayers(file.values, mode);
	const own = TILE_GROUNDS.filter((tile) => components[tile] !== void 0);
	return looks.every((tokens, at) => dangerStandsOut(tokens, at === looks.length - 1 ? photoGrounds(tokens, pictures) : []) && own.every((tile) => dangerStandsOut({
		...tokens,
		"--tile-bg": tokens[tile]
	})));
});
// src/theme/starters.ts
var SURFACE = "var(--c-surface-container)";
var sky = (colour) => `linear-gradient(180deg, ${colour} 0%, ${SURFACE} 100%)`;
var plain$1 = (colour, share) => `color-mix(in srgb, ${colour} ${share}%, ${SURFACE})`;
var NIGHT = "#0b1d45";
var MORNING = "#f2b79a";
var DAY = "#9fcbee";
sky(NIGHT), sky(MORNING), sky(DAY), sky("#e9a792");
plain$1(DAY, 45), plain$1(NIGHT, 60);
// src/ui/model/look-view.ts
var poorPlaces = (file, seed, light) => new Set(poorList(file, seed, light).map(({ id }) => id)).size;
// \0words-about-widgets:en
var en = {
	"tile.join": "{a} · {b}",
	"chip.more": "+{n}",
	"ownWidgets.may": "What this widget may do",
	"ownWidgets.mayRead": "Read the values of the devices you choose when you place it ({n}).",
	"ownWidgets.mayControl": "Control those devices as a tile does. A lock, door or alarm always asks in the dashboard first.",
	"ownWidgets.mayNothing": "Only show itself; it reads no devices.",
	"ownWidgets.mayFlows": "Start the flows you choose when you place it ({n}).",
	"ownWidgets.mayNot": "No other devices, no key, nothing kept, nothing outside its own tile. The dashboard blocks the internet; a determined maker could find a way around that, so never share anything secret through a widget.",
	"css.kind.light": "Light",
	"css.kind.switch": "Switch",
	"css.kind.sensor": "Sensor",
	"css.kind.multi": "Several values",
	"css.kind.tank": "Tank",
	"css.kind.button": "Button",
	"css.kind.generic": "Single value",
	"css.kind.flow": "Flow button",
	"css.kind.climate": "Climate",
	"css.kind.cover": "Blind",
	"css.kind.media": "Music and TV",
	"css.kind.guard": "Lock, garage door or alarm",
	"css.kind.fan": "Fan",
	"css.kind.vacuum": "Robot vacuum",
	"css.kind.appliance": "Appliance",
	"css.kind.charger": "Charger",
	"css.kind.car": "Car",
	"css.kind.mower": "Robot mower",
	"css.kind.fridge": "Fridge",
	"css.kind.cooking": "Cooking",
	"css.kind.humidity": "Humidity",
	"css.kind.camera": "Camera",
	"css.kind.widget": "Widget",
	"css.kind.hero": "Hero",
	"ownWidgets.wants": "What this widget wants",
	"ownWidgets.wants.no": "May not:",
	"ownWidgets.wants.zone": "One room you choose",
	"ownWidgets.wants.zones": "{n} rooms you choose",
	"ownWidgets.wants.zoneHelp": "Everything in it, and what comes later.",
	"ownWidgets.wants.zoneNamedHelp": "Its name and everything in it, and what comes later.",
	"ownWidgets.wants.kind": "The {kind} you choose",
	"ownWidgets.wants.kindHouse": "All {kind} in the house",
	"ownWidgets.wants.kindAny": "One kind of device you choose",
	"ownWidgets.wants.kindsAny": "{n} kinds of devices you choose",
	"ownWidgets.wants.kindHelp": "In one room, with the rooms inside it if you like, or in the whole house, and what comes later.",
	"ownWidgets.wants.kindHouseHelp": "In the whole house, and what comes later.",
	"ownWidgets.wants.devices": "Up to {n} devices you choose",
	"ownWidgets.wants.devicesKind": "Up to {n} {kind} you choose",
	"ownWidgets.wants.device": "One device you choose",
	"ownWidgets.wants.deviceMany": "{n} devices you choose",
	"ownWidgets.wants.readOnly": "Reading only.",
	"ownWidgets.wants.control": "Controls the devices you choose",
	"ownWidgets.wants.controlHelp": "A lock, door or alarm always asks in the dashboard first.",
	"ownWidgets.wants.flows": "Starts the flows you choose",
	"ownWidgets.wants.flowsHelp": "No other flows.",
	"ownWidgets.wants.zoneNames": "Knows the names of your rooms",
	"ownWidgets.wants.zoneNamesHelp": "All rooms, and which is inside which.",
	"ownWidgets.wants.history": "The history of those devices",
	"ownWidgets.wants.historyHelp": "As a chart does: up to 31 days back.",
	"ownWidgets.wants.storage": "A store of its own on your Homey",
	"ownWidgets.wants.storageHelp": "64 kB at most, the same on every device.",
	"ownWidgets.wants.storageAway": "Can be updated away from home too",
	"ownWidgets.wants.storageAwayHelp": "A paired phone may write in it. That is allowed because it controls nothing.",
	"ownWidgets.wants.weather": "The weather",
	"ownWidgets.wants.weatherHelp": "Reading only, as the Weather widget does.",
	"ownWidgets.wants.energy": "The energy of the house",
	"ownWidgets.wants.energyHelp": "Reading only, as the Energy widget does.",
	"ownWidgets.wants.boards": "Opens the dashboards you choose",
	"ownWidgets.wants.boardsHelp": "Only while you are using the widget.",
	"ownWidgets.wants.image": "A photo from Files you choose",
	"ownWidgets.wants.font": "A font from Files you choose",
	"ownWidgets.wants.icon": "An icon from Files you choose",
	"ownWidgets.wants.images": "{n} photos from Files you choose",
	"ownWidgets.wants.fonts": "{n} fonts from Files you choose",
	"ownWidgets.wants.icons": "{n} icons from Files you choose",
	"ownWidgets.wants.fileHelp": "It gets only that one file.",
	"ownWidgets.wants.filesHelp": "It gets only those files.",
	"ownWidgets.wants.nothing": "Only show itself",
	"ownWidgets.wants.nothingHelp": "It reads nothing of your house.",
	"ownWidgets.wants.controlsNothing": "It controls nothing: no devices, no flows.",
	"ownWidgets.wants.never": "No other rooms or devices, no key, nothing outside its own tile. The dashboard blocks the internet; never share anything secret through a widget.",
	"ownWidgets.badge.zone": "1 room",
	"ownWidgets.badge.zones": "{n} rooms",
	"ownWidgets.badge.device": "1 device",
	"ownWidgets.badge.devices": "{n} devices",
	"ownWidgets.badge.kindAny": "1 kind",
	"ownWidgets.badge.kindsAny": "{n} kinds",
	"ownWidgets.badge.control": "controls devices",
	"ownWidgets.badge.controlKind": "controls {kind}",
	"ownWidgets.badge.flows": "starts flows",
	"ownWidgets.badge.zoneNames": "room names",
	"ownWidgets.badge.history": "history",
	"ownWidgets.badge.storage": "storage",
	"ownWidgets.badge.storageAway": "updates away",
	"ownWidgets.badge.weather": "weather",
	"ownWidgets.badge.energy": "energy",
	"ownWidgets.badge.boards": "opens dashboards",
	"ownWidgets.badge.image": "photo",
	"ownWidgets.badge.font": "font",
	"ownWidgets.badge.icon": "icon",
	"ownWidgets.badge.readsNothing": "reads nothing",
	"ownWidgets.badge.controlsNothing": "controls nothing",
	"ownWidgets.kind.lights": "lights",
	"ownWidgets.kind.switches": "plugs and switches",
	"ownWidgets.kind.climate": "climate devices",
	"ownWidgets.kind.covers": "curtains and blinds",
	"ownWidgets.kind.media": "speakers and TVs",
	"ownWidgets.kind.household": "household appliances",
	"ownWidgets.kind.vehicles": "cars and chargers",
	"ownWidgets.kind.water": "tanks",
	"ownWidgets.kind.cameras": "cameras",
	"ownWidgets.kind.security": "locks, doors and alarms",
	"workbench.tab.html": "HTML",
	"workbench.tab.css": "CSS",
	"workbench.tab.js": "JS",
	"workbench.tab.settings": "Settings",
	"workbench.tab.file": "File",
	"workbench.flag.fetch": "Asks something from the internet. That does not work: the dashboard stops it.",
	"workbench.flag.xhr": "Asks something from the internet. That does not work: the dashboard stops it.",
	"workbench.flag.socket": "Asks something from the internet. That does not work: the dashboard stops it.",
	"workbench.flag.events": "Asks something from the internet. That does not work: the dashboard stops it.",
	"workbench.flag.peer": "Tries to connect to another device (RTCPeerConnection).",
	"workbench.flag.import": "Loads code from outside. That does not work.",
	"workbench.flag.eval": "Makes code out of text. Others then cannot read what the widget does.",
	"workbench.flag.function": "Makes code out of text. Others then cannot read what the widget does.",
	"workbench.flag.frame": "Puts a second frame inside the widget.",
	"workbench.flag.content-window": "Puts a second frame inside the widget.",
	"workbench.flag.fully": "Mentions fully, the interface of Fully Kiosk. A widget may not use it.",
	"workbench.flag.location": "Tries to open another page. The dashboard then stops the widget.",
	"workbench.flag.address": "There is an outside address in it. Pictures and fonts from an address do not load.",
	"workbench.flag.hidden": "Characters that cannot be seen. There can be more than you read.",
	"workbench.flag.encoded": "A long piece of encoded text. Others cannot see what is in it.",
	"workbench.flag.long-line": "A line of more than 1000 characters cannot be checked by reading.",
	"workbench.flag.password": "A password field. Never ask for anything secret in a widget.",
	"workbench.flag.photo-data": "A picture still holds data about the camera or the place. Paste it again.",
	"ownWidgets.wants.ownDevice": "Only the device of the tile it draws",
	"ownWidgets.wants.ownDeviceHelp": "The name, the state and the values, read only. It is told nothing of an alarm.",
	"ownWidgets.wants.neverDraws": "No storage, no other devices, no key, nothing outside its own tile. The dashboard blocks the internet; never share anything secret through a widget.",
	"ownWidgets.badge.ownDevice": "own device",
	"ownWidgets.badge.tile": "tile",
	"ownWidgets.badge.full": "whole dashboard",
	"ownWidgets.badge.draws": "kind of tile: {kinds}",
	"flagNote.at": "{text} ({where}, line {line})",
	"flagNote.photo": "A picture with data about the camera or the place",
	"flagNote.ticks": "Updates every {time} with a timer (setInterval)",
	"flagNote.ticksUnknown": "Updates by itself with a timer (setInterval)",
	"flagNote.animates": "Keeps drawing (requestAnimationFrame)"
};
// \0words-about-widgets:nl
var nl = {
	"tile.join": "{a} · {b}",
	"chip.more": "+{n}",
	"ownWidgets.may": "Wat deze widget mag",
	"ownWidgets.mayRead": "De waarden lezen van de apparaten die je bij het plaatsen kiest ({n}).",
	"ownWidgets.mayControl": "Die apparaten bedienen zoals een tegel. Een slot, deur of alarm vraagt altijd eerst in het dashboard.",
	"ownWidgets.mayNothing": "Alleen zichzelf tonen; hij leest geen apparaten.",
	"ownWidgets.mayFlows": "De flows starten die je bij het plaatsen kiest ({n}).",
	"ownWidgets.mayNot": "Geen andere apparaten, geen sleutel, niets bewaren, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; een vastberaden maker kan daar een weg omheen vinden, dus deel nooit iets geheims via een widget.",
	"css.kind.light": "Lamp",
	"css.kind.switch": "Schakelaar",
	"css.kind.sensor": "Sensor",
	"css.kind.multi": "Meer waarden",
	"css.kind.tank": "Tank",
	"css.kind.button": "Knop",
	"css.kind.generic": "Losse waarde",
	"css.kind.flow": "Flowknop",
	"css.kind.climate": "Klimaat",
	"css.kind.cover": "Zonwering",
	"css.kind.media": "Muziek en tv",
	"css.kind.guard": "Slot, garagedeur of alarm",
	"css.kind.fan": "Ventilator",
	"css.kind.vacuum": "Robotstofzuiger",
	"css.kind.appliance": "Huishoudelijk apparaat",
	"css.kind.charger": "Laadpaal",
	"css.kind.car": "Auto",
	"css.kind.mower": "Robotmaaier",
	"css.kind.fridge": "Koelkast",
	"css.kind.cooking": "Koken",
	"css.kind.humidity": "Vochtigheid",
	"css.kind.camera": "Camera",
	"css.kind.widget": "Widget",
	"css.kind.hero": "Blikvanger",
	"ownWidgets.wants": "Wat deze widget wil",
	"ownWidgets.wants.no": "Mag niet:",
	"ownWidgets.wants.zone": "Eén kamer die jij kiest",
	"ownWidgets.wants.zones": "{n} kamers die jij kiest",
	"ownWidgets.wants.zoneHelp": "Alles wat erin staat, ook wat er later bij komt.",
	"ownWidgets.wants.zoneNamedHelp": "De naam en alles wat erin staat, ook wat er later bij komt.",
	"ownWidgets.wants.kind": "De {kind} die je kiest",
	"ownWidgets.wants.kindHouse": "Alle {kind} in huis",
	"ownWidgets.wants.kindAny": "Eén soort apparaten die jij kiest",
	"ownWidgets.wants.kindsAny": "{n} soorten apparaten die jij kiest",
	"ownWidgets.wants.kindHelp": "In één kamer, als je wilt met de kamers erin, of in het hele huis, ook wat er later bij komt.",
	"ownWidgets.wants.kindHouseHelp": "In het hele huis, ook wat er later bij komt.",
	"ownWidgets.wants.devices": "Tot {n} apparaten die jij kiest",
	"ownWidgets.wants.devicesKind": "Tot {n} {kind} die jij kiest",
	"ownWidgets.wants.device": "Eén apparaat dat jij kiest",
	"ownWidgets.wants.deviceMany": "{n} apparaten die jij kiest",
	"ownWidgets.wants.readOnly": "Alleen lezen.",
	"ownWidgets.wants.control": "Bedient de apparaten die je kiest",
	"ownWidgets.wants.controlHelp": "Een slot, deur of alarm vraagt altijd eerst in het dashboard.",
	"ownWidgets.wants.flows": "Start de flows die je kiest",
	"ownWidgets.wants.flowsHelp": "Geen andere flows.",
	"ownWidgets.wants.zoneNames": "Kent de namen van je kamers",
	"ownWidgets.wants.zoneNamesHelp": "Alle kamers, en welke in welke ligt.",
	"ownWidgets.wants.history": "De geschiedenis van die apparaten",
	"ownWidgets.wants.historyHelp": "Zoals een grafiek: tot 31 dagen terug.",
	"ownWidgets.wants.storage": "Een eigen opslag op je Homey",
	"ownWidgets.wants.storageHelp": "Hooguit 64 kB, op elk apparaat gelijk.",
	"ownWidgets.wants.storageAway": "Ook onderweg bij te werken",
	"ownWidgets.wants.storageAwayHelp": "Een gekoppelde telefoon mag erin schrijven. Dat mag, omdat hij niets bedient.",
	"ownWidgets.wants.weather": "Het weer",
	"ownWidgets.wants.weatherHelp": "Alleen lezen, zoals de widget Weer.",
	"ownWidgets.wants.energy": "Energie van het huis",
	"ownWidgets.wants.energyHelp": "Alleen lezen, zoals de widget Energie.",
	"ownWidgets.wants.boards": "Opent de dashboards die je kiest",
	"ownWidgets.wants.boardsHelp": "Alleen als je in de widget bezig bent.",
	"ownWidgets.wants.image": "Een foto uit Bestanden die je kiest",
	"ownWidgets.wants.font": "Een lettertype uit Bestanden dat je kiest",
	"ownWidgets.wants.icon": "Een icoon uit Bestanden dat je kiest",
	"ownWidgets.wants.images": "{n} foto’s uit Bestanden die je kiest",
	"ownWidgets.wants.fonts": "{n} lettertypen uit Bestanden die je kiest",
	"ownWidgets.wants.icons": "{n} iconen uit Bestanden die je kiest",
	"ownWidgets.wants.fileHelp": "Hij krijgt alleen dat ene bestand.",
	"ownWidgets.wants.filesHelp": "Hij krijgt alleen die bestanden.",
	"ownWidgets.wants.nothing": "Alleen zichzelf tonen",
	"ownWidgets.wants.nothingHelp": "Hij leest niets van je huis.",
	"ownWidgets.wants.controlsNothing": "Hij bedient niets: geen apparaten, geen flows.",
	"ownWidgets.wants.never": "Geen andere kamers of apparaten, geen sleutel, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; deel nooit iets geheims via een widget.",
	"ownWidgets.badge.zone": "1 kamer",
	"ownWidgets.badge.zones": "{n} kamers",
	"ownWidgets.badge.device": "1 apparaat",
	"ownWidgets.badge.devices": "{n} apparaten",
	"ownWidgets.badge.kindAny": "1 soort",
	"ownWidgets.badge.kindsAny": "{n} soorten",
	"ownWidgets.badge.control": "bedient apparaten",
	"ownWidgets.badge.controlKind": "bedient {kind}",
	"ownWidgets.badge.flows": "start flows",
	"ownWidgets.badge.zoneNames": "kamernamen",
	"ownWidgets.badge.history": "geschiedenis",
	"ownWidgets.badge.storage": "opslag",
	"ownWidgets.badge.storageAway": "onderweg bij te werken",
	"ownWidgets.badge.weather": "weer",
	"ownWidgets.badge.energy": "energie",
	"ownWidgets.badge.boards": "opent dashboards",
	"ownWidgets.badge.image": "foto",
	"ownWidgets.badge.font": "lettertype",
	"ownWidgets.badge.icon": "icoon",
	"ownWidgets.badge.readsNothing": "leest niets",
	"ownWidgets.badge.controlsNothing": "bedient niets",
	"ownWidgets.kind.lights": "lampen",
	"ownWidgets.kind.switches": "stekkers en schakelaars",
	"ownWidgets.kind.climate": "klimaatapparaten",
	"ownWidgets.kind.covers": "gordijnen en zonwering",
	"ownWidgets.kind.media": "speakers en tv’s",
	"ownWidgets.kind.household": "huishoudelijke apparaten",
	"ownWidgets.kind.vehicles": "auto’s en laadpalen",
	"ownWidgets.kind.water": "tanks",
	"ownWidgets.kind.cameras": "camera’s",
	"ownWidgets.kind.security": "sloten, deuren en melders",
	"workbench.tab.html": "HTML",
	"workbench.tab.css": "CSS",
	"workbench.tab.js": "JS",
	"workbench.tab.settings": "Instellingen",
	"workbench.tab.file": "Bestand",
	"workbench.flag.fetch": "Vraagt iets van het internet. Dat lukt niet: het dashboard houdt het tegen.",
	"workbench.flag.xhr": "Vraagt iets van het internet. Dat lukt niet: het dashboard houdt het tegen.",
	"workbench.flag.socket": "Vraagt iets van het internet. Dat lukt niet: het dashboard houdt het tegen.",
	"workbench.flag.events": "Vraagt iets van het internet. Dat lukt niet: het dashboard houdt het tegen.",
	"workbench.flag.peer": "Probeert een verbinding met een ander apparaat te maken (RTCPeerConnection).",
	"workbench.flag.import": "Haalt code van buiten binnen. Dat lukt niet.",
	"workbench.flag.eval": "Maakt code uit tekst. Een ander kan dan niet lezen wat de widget doet.",
	"workbench.flag.function": "Maakt code uit tekst. Een ander kan dan niet lezen wat de widget doet.",
	"workbench.flag.frame": "Zet een tweede vak in de widget.",
	"workbench.flag.content-window": "Zet een tweede vak in de widget.",
	"workbench.flag.fully": "Noemt fully, de koppeling van Fully Kiosk. Een widget mag daar niet bij.",
	"workbench.flag.location": "Probeert een andere pagina te openen. Het dashboard zet de widget dan stil.",
	"workbench.flag.address": "Er staat een adres van buiten in. Plaatjes en lettertypen van een adres laden niet.",
	"workbench.flag.hidden": "Tekens die je niet ziet. Er kan meer staan dan je leest.",
	"workbench.flag.encoded": "Een lang stuk gecodeerde tekst. Een ander kan niet zien wat erin zit.",
	"workbench.flag.long-line": "Een regel van meer dan 1000 tekens is niet na te lezen.",
	"workbench.flag.password": "Een wachtwoordveld. Vraag in een widget nooit om iets geheims.",
	"workbench.flag.photo-data": "In een plaatje zitten nog gegevens van de camera of de plek. Plak het opnieuw.",
	"ownWidgets.wants.ownDevice": "Alleen het apparaat van de tegel die hij tekent",
	"ownWidgets.wants.ownDeviceHelp": "De naam, de stand en de waarden, alleen lezen. Van een alarm hoort hij niets.",
	"ownWidgets.wants.neverDraws": "Geen opslag, geen andere apparaten, geen sleutel, niets buiten zijn eigen tegel. Het dashboard houdt internet tegen; deel nooit iets geheims via een widget.",
	"ownWidgets.badge.ownDevice": "eigen apparaat",
	"ownWidgets.badge.tile": "tegel",
	"ownWidgets.badge.full": "heel dashboard",
	"ownWidgets.badge.draws": "soort tegel: {kinds}",
	"flagNote.at": "{text} ({where}, regel {line})",
	"flagNote.photo": "Een plaatje met gegevens van de camera of de plek",
	"flagNote.ticks": "Werkt elke {time} bij met een klok (setInterval)",
	"flagNote.ticksUnknown": "Werkt vanzelf bij met een klok (setInterval)",
	"flagNote.animates": "Tekent steeds opnieuw (requestAnimationFrame)"
};
// src/controls/camera-image.ts
var PNG_SIG = [
	137,
	80,
	78,
	71,
	13,
	10,
	26,
	10
];
var RIFF_SIG = [
	82,
	73,
	70,
	70
];
var WEBP_SIG = [
	87,
	69,
	66,
	80
];
var matchesAt = (bytes, offset, sig) => sig.every((byte, index) => bytes[offset + index] === byte);
function detectImageMime(bytes) {
	if (bytes.length < 12) return null;
	if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "image/jpeg";
	if (matchesAt(bytes, 0, PNG_SIG)) return "image/png";
	if (matchesAt(bytes, 0, RIFF_SIG) && matchesAt(bytes, 8, WEBP_SIG)) return "image/webp";
	return null;
}
// src/files/sniff.ts
var PICTURES = {
	"image/jpeg": "jpeg",
	"image/png": "png",
	"image/webp": "webp"
};
var FONTS = /* @__PURE__ */ new Set([
	"\0\0\0",
	"OTTO",
	"true",
	"ttcf",
	"wOFF"
]);
var PHOTO_BRANDS = /* @__PURE__ */ new Set([
	"heic",
	"heix",
	"hevc",
	"hevx",
	"heim",
	"heis",
	"hevm",
	"hevs",
	"mif1",
	"msf1",
	"avif",
	"avis"
]);
var HEAD = 65536;
var SPACE$1 = /\s*/y;
var letters = (bytes, at) => String.fromCharCode(...bytes.subarray(at, at + 4));
function photoInBox(bytes) {
	if (bytes.length < 16 || letters(bytes, 4) !== "ftyp") return false;
	const end = Math.min(new DataView(bytes.buffer, bytes.byteOffset).getUint32(0), bytes.length, 256);
	for (let at = 8; at + 4 <= end; at += 4) if (at !== 12 && PHOTO_BRANDS.has(letters(bytes, at))) return true;
	return false;
}
function drawing(bytes) {
	const text = new TextDecoder().decode(bytes.subarray(0, HEAD));
	for (let at = 0;;) {
		SPACE$1.lastIndex = at;
		at += SPACE$1.exec(text)[0].length;
		const end = text.startsWith("<!--", at) ? "-->" : text.startsWith("<?", at) ? "?>" : null;
		if (end === null) return /^<(?:!doctype\s+svg|(?:[a-z][\w.-]*:)?svg)[\s/>]/i.test(text.slice(at, at + 100));
		const found = text.indexOf(end, at + 2);
		if (found < 0) return false;
		at = found + end.length;
	}
}
function sniff(bytes) {
	const picture = detectImageMime(bytes);
	if (picture) return PICTURES[picture];
	const head = letters(bytes, 0);
	if (/^GIF8[79]a/.test(head + letters(bytes, 4))) return "gif";
	if (head === "wOF2") return "woff2";
	if (FONTS.has(head)) return "font";
	if (photoInBox(bytes)) return "heic";
	return drawing(bytes) ? "svg" : "other";
}
// src/widgets/flags.ts
var RED_FLAGS = [
	"fetch",
	"xhr",
	"socket",
	"events",
	"peer",
	"import",
	"eval",
	"function",
	"frame",
	"content-window",
	"fully",
	"location",
	"address",
	"hidden",
	"encoded",
	"long-line",
	"password",
	"photo-data"
];
var MOST$1 = 20;
var TEXT = 60;
var ENCODED = 500;
var LINE = 1e3;
var word = (name) => new RegExp(`(?<![\\w$])${name}(?![\\w$])`, "g");
var used = (name) => new RegExp(`(?<![\\w$-])${name}(?=\\s*(?:\\(|\\.\\w|\\[|=(?!=))|["'\`]\\s*\\])`, "g");
var RULES = [
	{
		flag: "fetch",
		pattern: word("fetch"),
		inHtml: used("fetch")
	},
	{
		flag: "fetch",
		pattern: word("sendBeacon")
	},
	{
		flag: "xhr",
		pattern: word("XMLHttpRequest")
	},
	{
		flag: "socket",
		pattern: word("WebSocket")
	},
	{
		flag: "events",
		pattern: word("EventSource")
	},
	{
		flag: "peer",
		pattern: word("(?:webkit|moz)?RTCPeerConnection")
	},
	{
		flag: "import",
		pattern: /(?<![\w$])(?:import\s*\(|importScripts(?![\w$])|new\s+(?:Shared)?Worker(?![\w$]))/g
	},
	{
		flag: "eval",
		pattern: word("eval"),
		inHtml: used("eval")
	},
	{
		flag: "function",
		pattern: /(?<![\w$])(?:new\s+Function(?![\w$])|Function\s*\()|(["'`])Function\1/g
	},
	{
		flag: "function",
		pattern: /(?:\.\s*constructor|\[\s*(["'`])constructor\1\s*\])\s*(?:\?\.\s*|\.\s*(?:call|apply|bind)\s*)?[(`]/g
	},
	{
		flag: "frame",
		pattern: /<(?:iframe|object|embed)(?![\w-])|(["'`])iframe\1/gi
	},
	{
		flag: "frame",
		pattern: /(?<![\w$])createElement(?:NS)?\s*\([^()"'`]*(["'`])(?:object|embed)\1/gi
	},
	{
		flag: "content-window",
		pattern: word("contentWindow")
	},
	{
		flag: "fully",
		pattern: word("fully"),
		inHtml: used("fully")
	},
	{
		flag: "location",
		pattern: word("location"),
		inHtml: used("location")
	},
	{
		flag: "location",
		pattern: /(?<![\w$])window\s*(?:\.\s*open|\[\s*(["'`])open\1\s*\])\s*\(/g
	},
	{
		flag: "location",
		pattern: /<(?:a\s(?:[^<>]*?\s)?(?:xlink:)?href\s*=|meta\s[^<>]*?http-equiv\s*=[\s\\"']*refresh(?![\w-]))/gi
	},
	{
		flag: "password",
		pattern: /(?<![\w$])type\s*=\s*(?:\\?["'`]\s*)?password(?![\w$-])|(["'`])type\1\s*,\s*(["'`])password\2/gi
	}
];
var WITH_KIND = /(?<![\w$])(?:https?|wss?|ftp):(?:\\?\/){2}(?!www\.w3\.org(?![\w.:@-]))/;
var address = (before) => new RegExp(String.raw`(?:${WITH_KIND.source}|\/\/(?:(?<=(?:${before.source})\/\/)(?=[\w-]+\.[\w-])|(?<=["'\x60]\/\/)(?=\$\{)))[^\s"'\x60<>)]*`, "gi");
var ADDRESS$1 = address(/["'`]\s*|[(=]|url\(\s*|\d[wx]\s*,\s*/);
var ADDRESS_IN_HTML = address(/["'`]\s*|\(|[=,]\s*|url\(\s*/);
var FILE = String.raw`data:(?:image\\?\/|font\\?\/|application\/(?:x-)?font-|application\/vnd\.ms-fontobject)`;
var IN_CODE = new RegExp(String.raw`${FILE}(?<=(["'\x60])\s*${FILE})(?:(?!\1)[^\r\n])*|${FILE}[^\s"'\x60)]*`, "gi");
var HIDDEN = /(?:(?<=[\p{Extended_Pictographic}\p{Emoji_Modifier}])[\ufe0e\ufe0f]|(?<=[\d#*])\ufe0f(?=\u20e3)|(?<=[\p{Extended_Pictographic}\p{Emoji_Modifier}]\ufe0f?)\u200d(?=\p{Extended_Pictographic})|(?<=\p{L})\xad(?=\p{L}))|([\p{Default_Ignorable_Code_Point}\u2028\u2029\u2800\ufff9-\ufffb\0-\x08\v\x0e-\x1f\x7f-\x9f]+)/gu;
var numberOf$2 = (mark) => {
	const hex = mark.codePointAt(0).toString(16);
	return hex.length > 4 ? `\\u{${hex}}` : `\\u${hex.padStart(4, "0")}`;
};
var showHidden = (code) => code.replace(HIDDEN, (all, hidden) => hidden === void 0 ? all : [...hidden].map(numberOf$2).join(""));
function hiddenIn(code, tell) {
	for (const { index, 1: hidden } of code.matchAll(HIDDEN)) if (hidden !== void 0) tell(index, [...hidden.slice(0, TEXT)].map(numberOf$2).join(""));
}
var lettersIn = (bytes, from, length) => String.fromCharCode(...bytes.subarray(from, from + length));
var highIn = (bytes, from, length) => bytes.subarray(from, from + length).reduce((all, byte) => all * 256 + byte, 0);
function* picturePieces(bytes) {
	const letters = (from, length) => lettersIn(bytes, from, length);
	const piece = (name, from, inside, end, to = end) => ({
		name,
		from,
		to,
		holds: bytes.subarray(inside, end)
	});
	const ended = (at) => [piece("end", at, at, at), ...at < bytes.length ? [piece("after", at, at, bytes.length)] : []];
	if (letters(0, 2) === "ÿØ") {
		const goesOn = (at) => {
			const next = bytes[at + 1];
			return bytes[at] !== 255 || next === 0 || next === 255 || next >= 208 && next <= 215;
		};
		for (let at = 2; at + 2 <= bytes.length && bytes[at] === 255;) {
			const marker = bytes[at + 1];
			if (marker === 255) {
				at += 1;
				continue;
			}
			if (marker === 1 || marker >= 208 && marker <= 215) {
				at += 2;
				continue;
			}
			if (marker === 217) {
				yield* ended(at + 2);
				return;
			}
			let to = at + 2 + Math.max(highIn(bytes, at + 2, 2), 2);
			if (marker === 218) while (to < bytes.length && goesOn(to)) to += 1;
			yield piece(marker.toString(16), at, at + 4, to);
			at = to;
		}
	} else if (letters(0, 8) === "PNG\r\n\n") for (let at = 8; at + 8 <= bytes.length;) {
		const name = letters(at + 4, 4);
		const end = at + 8 + highIn(bytes, at, 4);
		yield piece(name, at, at + 8, end, end + 4);
		at = end + 4;
		if (name !== "IEND") continue;
		if (at <= bytes.length) yield* ended(at);
		return;
	}
	else if (letters(0, 4) === "RIFF" && letters(8, 4) === "WEBP") {
		const low = (from) => highIn(bytes.slice(from, from + 4).reverse(), 0, 4);
		const whole = 8 + low(4);
		if (whole < 12) return;
		let at = 12;
		while (at + 8 <= Math.min(whole, bytes.length)) {
			const end = at + 8 + low(at + 4);
			const to = end + (end - at) % 2;
			yield piece(letters(at, 4), at, at + 8, end, to);
			if (end > whole) return;
			at = to;
		}
		if (at >= whole && whole <= bytes.length) yield* ended(Math.max(at, whole));
	}
}
function turnIn(note) {
	const bytes = note.subarray(lettersIn(note, 0, 4) === "Exif" ? 6 : 0);
	const order = lettersIn(bytes, 0, 2);
	if (order !== "II" && order !== "MM") return null;
	const number = (at, length) => highIn(order === "II" ? bytes.slice(at, at + length).reverse() : bytes.subarray(at, at + length), 0, length);
	if (number(2, 2) !== 42) return null;
	const list = number(4, 4);
	const count = number(list, 2);
	for (let entry = list + 2, at = 0; at < count && entry + 12 <= bytes.length; at += 1, entry += 12) {
		if (number(entry, 2) !== 274) continue;
		const way = number(entry + 8, 2);
		if (number(entry + 2, 2) !== 3 || way < 1 || way > 8) return null;
		return {
			way,
			alone: list === 8 && count === 1 && bytes.length === 26 && number(22, 4) === 0
		};
	}
	return null;
}
function isNote(name, holds) {
	if (name === "e1") return /^(?:Exif\0|http:\/\/ns\.adobe\.com\/x[am]p\/)/.test(lettersIn(holds, 0, 28));
	return name === "iTXt" ? lettersIn(holds, 0, 17) === "XML:com.adobe.xmp" : [
		"eXIf",
		"EXIF",
		"XMP "
	].includes(name);
}
var LISTED = 65536;
var NOTE_IN_BOX = /infe(?:\x02[^]{7}|\x03[^]{9})(?:Exif|mime[^\0]{0,100}\0application\/rdf\+xml)/;
function boxHoldsNote(bytes) {
	if (lettersIn(bytes, 4, 4) !== "ftyp") return false;
	for (let at = 0; at + 8 <= bytes.length;) {
		const said = highIn(bytes, at, 4);
		const length = said === 1 ? highIn(bytes, at + 8, 8) : said || Infinity;
		if (lettersIn(bytes, at + 4, 4) === "meta") return NOTE_IN_BOX.test(lettersIn(bytes, at, Math.min(length, LISTED)));
		at += Math.max(length, 8);
	}
	return false;
}
function holdsPhotoData(bytes) {
	for (const { name, holds } of picturePieces(bytes)) if (isNote(name, holds) && !turnIn(holds)?.alone) return true;
	return boxHoldsNote(bytes);
}
var PICTURE = /data:image\\?\/([\w.+-]*)((?:\s*;\s*[\w.=+-]+)*)\s*,/gi;
var QUOTE = String.raw`&(?:quot|apos|#0*3[49]|#x0*2[27]);`;
var QUOTE_BEFORE = new RegExp(String.raw`(?:["'\x60]|${QUOTE})$`, "i");
var BREAK = String.raw`\s+|\\[nrt\r\n]|&#(?:0*(?:9|10|13)|x0*[9ad]);`;
var NEXT = String.raw`\\?["'\x60]\s*[+,]\s*\\?["'\x60]`;
var RUN = /(?:[a-z\d+/=%]+|\\\/)*/iy;
var LINES = new RegExp(String.raw`(?:[a-z\d+/=%]+|\\\/|${BREAK})*`, "iy");
var TEXTS = new RegExp(String.raw`(?:[a-z\d+/=%]+|\\\/|${BREAK}|${NEXT})*`, "iy");
var NO_LETTERS = new RegExp(String.raw`${NEXT}|${BREAK}|\\`, "gi");
var LETTERS = /^(?:[a-z\d+/]{4})*(?:[a-z\d+/]{2,3})?=*$/i;
var END = new RegExp(String.raw`$|[\s)<>]|\\?["'\x60](?!\s*\+)|,(?=\s)|${QUOTE}`, "iy");
var SIZE = new RegExp(String.raw`\s+\d[\d.]*[wx]\s*(?:,|["'\x60]|\\["'\x60]|${QUOTE}|$)`, "iy");
var BYTES = {
	"\"": /[^\s"]*/y,
	"'": /[^\s']*/y,
	"`": /[^\s`]*/y
};
var BYTES_ELSE = new RegExp(String.raw`(?:[^\s"'\x60)&]+|(?!${QUOTE})&)*`, "iy");
var NO_BYTE = /[\\\u0080-\uffff]|&#?\w+;/;
var takenAt = (pattern, code, at) => {
	pattern.lastIndex = at;
	return pattern.exec(code)?.[0] ?? null;
};
var fromLetters = (letters) => Uint8Array.from(letters, (letter) => letter.charCodeAt(0));
var fromPercent = (text) => text.replace(/%([\da-f]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
var lettersOf = (written) => fromPercent(written.replace(NO_LETTERS, "")).replace(/\s/g, "");
function fromBase64(letters) {
	const plain = /^[a-z\d+/]*/i.exec(letters)[0];
	return fromLetters(atob(plain.length % 4 === 1 ? plain.slice(0, -1) : plain));
}
var isWhole = (bytes) => [...picturePieces(bytes)].some(({ name }) => name === "end");
function quoteBefore(code, at) {
	let before = at - 1;
	while (/\s/.test(code[before] ?? "")) before -= 1;
	return QUOTE_BEFORE.exec(code.slice(Math.max(0, before - 9), before + 1))?.[0] ?? "";
}
function* picturesWritten(code) {
	const heads = new RegExp(PICTURE);
	for (let match = heads.exec(code); match; match = heads.exec(code)) {
		const [head, said, more] = match;
		const from = match.index;
		const start = from + head.length;
		const quote = quoteBefore(code, from);
		if (/;\s*base64$/i.test(more)) {
			const run = takenAt(RUN, code, start);
			const first = quote === "" || takenAt(SIZE, code, start + run.length) !== null ? run : takenAt(LINES, code, start);
			const to = start + first.length;
			const written = isWhole(fromBase64(lettersOf(first))) ? first : takenAt(TEXTS, code, start);
			const letters = lettersOf(written);
			if (letters === "") continue;
			const all = written === first && takenAt(END, code, to) !== null && LETTERS.test(letters);
			yield {
				from,
				to,
				head,
				said,
				bytes: fromBase64(letters),
				all
			};
		} else if (/^svg/i.test(said)) yield {
			from,
			to: start,
			head,
			said,
			bytes: /* @__PURE__ */ new Uint8Array(),
			all: false
		};
		else {
			const written = takenAt(BYTES[quote] ?? BYTES_ELSE, code, start).replace(/[\\,]$/, "");
			const to = start + written.length;
			heads.lastIndex = to;
			if (written !== "") yield {
				from,
				to,
				head: `${head.slice(0, -1)};base64,`,
				said,
				bytes: fromLetters(fromPercent(written)),
				all: takenAt(END, code, to) !== null && !NO_BYTE.test(written)
			};
		}
	}
}
function photosIn(code, tell) {
	for (const { from, to, bytes } of picturesWritten(code)) if (holdsPhotoData(bytes)) tell(from, code.slice(from, to));
}
var short = (text) => {
	const letters = [...text.slice(0, 240).replace(/[\s\0]+/g, " ").trim()];
	return letters.length > TEXT ? `${letters.slice(0, 59).join("")}…` : letters.join("");
};
function listOf(part) {
	const found = [];
	const count = /* @__PURE__ */ new Map();
	const seen = /* @__PURE__ */ new Set();
	return {
		found,
		tell(flag, line, whole) {
			const text = short(whole);
			const same = `${flag} ${line} ${text}`;
			const before = count.get(flag) ?? 0;
			if (before >= MOST$1 || seen.has(same)) return;
			seen.add(same);
			count.set(flag, before + 1);
			found.push({
				flag,
				part,
				line,
				text
			});
		}
	};
}
function contentsOf(code, tell, addresses = ADDRESS$1) {
	for (const { index, 0: text } of code.matchAll(addresses)) tell("address", index, text);
	hiddenIn(code, (at, text) => {
		tell("hidden", at, text);
	});
	const bare = code.replace(IN_CODE, (file) => "\0".repeat(file.length));
	for (const { index, 0: text } of bare.matchAll(/[\w+/-]+/g)) if (text.length >= ENCODED) tell("encoded", index, text);
	for (const { index, 0: line } of bare.matchAll(/[^\r\n]+/g)) if (line.length > LINE && line.replaceAll("\0", "").length > LINE) tell("long-line", index, line);
	photosIn(code, (at, text) => {
		tell("photo-data", at, text);
	});
}
function codeFlags(part, code) {
	const { found, tell } = listOf(part);
	const starts = [0];
	for (const { index, 0: { length } } of code.matchAll(/\r\n|\r|\n/g)) starts.push(index + length);
	const lineOf = (at) => {
		let [low, high] = [0, starts.length];
		while (high - low > 1) {
			const half = low + high >> 1;
			if (starts[half] <= at) low = half;
			else high = half;
		}
		return low + 1;
	};
	const tellAt = (flag, at, text) => tell(flag, lineOf(at), text);
	for (const { flag, pattern, inHtml } of RULES) {
		if (part === "css" && inHtml) continue;
		for (const { index, 0: text } of code.matchAll(part === "html" && inHtml ? inHtml : pattern)) tellAt(flag, index, text);
	}
	contentsOf(code, tellAt, part === "html" ? ADDRESS_IN_HTML : ADDRESS$1);
	return found.sort((a, b) => a.line - b.line || RED_FLAGS.indexOf(a.flag) - RED_FLAGS.indexOf(b.flag));
}
function settingFlags(settings) {
	const { found, tell } = listOf("settings");
	if (!Array.isArray(settings)) return found;
	for (const [index, setting] of settings.entries()) {
		const left = [setting];
		while (left.length > 0) {
			const one = left.pop();
			if (typeof one === "string") contentsOf(JSON.stringify(one), (flag, _, text) => {
				tell(flag, index + 1, text);
			});
			else if (typeof one === "object" && one !== null) left.push(...Object.values(one).reverse());
		}
	}
	return found;
}
function textFlags(texts) {
	const { found, tell } = listOf("file");
	const all = Object.values(Object(texts)).flatMap((ofLanguage) => Object.values(Object(ofLanguage)));
	for (const [index, text] of all.entries()) {
		if (typeof text !== "string") continue;
		hiddenIn(text, (_, hidden) => {
			tell("hidden", index + 1, hidden);
		});
		photosIn(JSON.stringify(text), (_, photo) => {
			tell("photo-data", index + 1, photo);
		});
	}
	return found;
}
function redFlags(widget) {
	return [
		...codeFlags("html", widget.html),
		...codeFlags("css", widget.css),
		...codeFlags("js", widget.js),
		...settingFlags(widget.settings),
		...textFlags(widget.texts)
	];
}
// src/widgets/permissions.ts
var WIDGET_PERMISSIONS = [
	"devices",
	"control",
	"flows",
	"zones",
	"history",
	"storage",
	"storage-away",
	"weather",
	"energy",
	"boards",
	"assets"
];
function chosenKinds(widget) {
	return {
		devices: widget.settings.filter((s) => s.type === "device").length,
		flows: widget.settings.filter((s) => s.type === "flow").length
	};
}
function permissionsOf(widget) {
	if (widget.version === 2) return new Set(widget.permissions);
	const { devices, flows } = chosenKinds(widget);
	return /* @__PURE__ */ new Set([...devices > 0 ? ["devices", "control"] : [], ...flows > 0 ? ["flows"] : []]);
}
var drawsTile = (widget) => widget.version === 2 && widget.draws !== void 0;
var SORT_BADGES = {
	tile: "ownWidgets.badge.tile",
	full: "ownWidgets.badge.full",
	draws: "ownWidgets.badge.draws"
};
var DEVICE_SETTINGS = [
	"device",
	"devices",
	"zone",
	"class"
];
function grouped(settings, keyOf) {
	const groups = /* @__PURE__ */ new Map();
	for (const setting of settings) {
		const key = keyOf(setting);
		groups.set(key, [...groups.get(key) ?? [], setting]);
	}
	return groups;
}
function deviceLines(widget, may, t) {
	const of = (type) => widget.settings.filter((setting) => setting.type === type);
	const kindName = (kind) => t(`ownWidgets.kind.${kind}`);
	const line = (icon, text, help, badge) => ({
		id: "devices",
		icon,
		text,
		help: [...help ? [t(help)] : [], ...may.has("control") ? [] : [t("ownWidgets.wants.readOnly")]].join(" "),
		badge
	});
	const lines = [];
	const rooms = of("zone").length;
	if (rooms > 0) lines.push(line("meeting_room", rooms === 1 ? t("ownWidgets.wants.zone") : t("ownWidgets.wants.zones", { n: rooms }), may.has("zones") ? "ownWidgets.wants.zoneNamedHelp" : "ownWidgets.wants.zoneHelp", rooms === 1 ? t("ownWidgets.badge.zone") : t("ownWidgets.badge.zones", { n: rooms })));
	for (const [kind, settings] of grouped(of("class"), (setting) => setting.kind)) {
		const n = settings.length;
		const inRoom = settings.some(({ zone }) => zone !== void 0);
		const help = inRoom ? "ownWidgets.wants.kindHelp" : "ownWidgets.wants.kindHouseHelp";
		if (kind !== void 0) lines.push(line("category", t(inRoom ? "ownWidgets.wants.kind" : "ownWidgets.wants.kindHouse", { kind: kindName(kind) }), help, kindName(kind)));
		else lines.push(line("category", n === 1 ? t("ownWidgets.wants.kindAny") : t("ownWidgets.wants.kindsAny", { n }), help, n === 1 ? t("ownWidgets.badge.kindAny") : t("ownWidgets.badge.kindsAny", { n })));
	}
	const several = grouped(of("devices").filter(({ max }) => max !== 1), (setting) => setting.kind);
	const most = (settings = []) => settings.reduce((sum, { max = 0 }) => sum + max, 0);
	const ones = widget.settings.some(({ type }) => DEVICE_SETTINGS.includes(type)) ? of("device").length + of("devices").filter(({ max }) => max === 1).length : 1;
	const counted = ones + most(several.get(void 0));
	const countBadge = counted === 1 ? t("ownWidgets.badge.device") : t("ownWidgets.badge.devices", { n: counted });
	for (const [kind, settings] of several) {
		const n = most(settings);
		if (kind !== void 0) lines.push(line("devices_other", t("ownWidgets.wants.devicesKind", {
			n,
			kind: kindName(kind)
		}), null, kindName(kind)));
		else lines.push(line("devices_other", t("ownWidgets.wants.devices", { n }), null, countBadge));
	}
	if (ones > 0) lines.push(line("devices_other", ones === 1 ? t("ownWidgets.wants.device") : t("ownWidgets.wants.deviceMany", { n: ones }), null, countBadge));
	return lines;
}
function onlyKind(widget) {
	const kinds = new Set(widget.settings.filter(({ type }) => DEVICE_SETTINGS.includes(type)).map(({ kind }) => kind));
	const [kind] = kinds;
	return kinds.size === 1 && kind !== void 0 ? kind : null;
}
function fileLines(widget, t) {
	const counts = grouped(widget.settings.filter(({ type }) => type === "asset"), ({ file }) => file ?? "image");
	if (counts.size === 0) counts.set("image", []);
	return [
		"image",
		"font",
		"icon"
	].filter((kind) => counts.has(kind)).map((kind) => {
		const n = counts.get(kind).length;
		return {
			id: "assets",
			icon: "folder",
			badge: t(`ownWidgets.badge.${kind}`),
			...n > 1 ? {
				text: t(`ownWidgets.wants.${kind}s`, { n }),
				help: t("ownWidgets.wants.filesHelp")
			} : {
				text: t(`ownWidgets.wants.${kind}`),
				help: t("ownWidgets.wants.fileHelp")
			}
		};
	});
}
function firstLines(widget, t) {
	const { devices: n, flows } = chosenKinds(widget);
	const lines = [];
	if (n > 0) lines.push({
		id: "devices",
		icon: "devices_other",
		text: t("ownWidgets.mayRead", { n }),
		help: "",
		badge: n === 1 ? t("ownWidgets.badge.device") : t("ownWidgets.badge.devices", { n })
	}, {
		id: "control",
		icon: "toggle_on",
		text: t("ownWidgets.mayControl"),
		help: "",
		badge: t("ownWidgets.badge.control"),
		marked: true
	});
	else lines.push({
		id: "nothing",
		icon: "widgets",
		text: t("ownWidgets.mayNothing"),
		help: "",
		badge: t("ownWidgets.badge.readsNothing")
	});
	if (flows > 0) lines.push({
		id: "flows",
		icon: "play_circle",
		text: t("ownWidgets.mayFlows", { n: flows }),
		help: "",
		badge: t("ownWidgets.badge.flows"),
		marked: true
	});
	return lines;
}
function linesOf(id, widget, may, t) {
	const line = (icon, name) => ({
		id,
		icon,
		text: t(`ownWidgets.wants.${name}`),
		help: t(`ownWidgets.wants.${name}Help`),
		badge: t(`ownWidgets.badge.${name}`)
	});
	switch (id) {
		case "devices": return deviceLines(widget, may, t);
		case "control": {
			const kind = onlyKind(widget);
			return [{
				...line("toggle_on", "control"),
				...kind ? { badge: t("ownWidgets.badge.controlKind", { kind: t(`ownWidgets.kind.${kind}`) }) } : {},
				marked: true
			}];
		}
		case "flows": return [{
			...line("play_circle", "flows"),
			marked: true
		}];
		case "zones": return [line("meeting_room", "zoneNames")];
		case "history": return [line("history", "history")];
		case "storage": return [line("sticky_note_2", "storage")];
		case "storage-away": return [line("cloud", "storageAway")];
		case "weather": return [line("partly_cloudy_day", "weather")];
		case "energy": return [line("bolt", "energy")];
		case "boards": return [line("dashboard", "boards")];
		case "assets": return fileLines(widget, t);
	}
}
function describePermissions(widget, t) {
	const may = permissionsOf(widget);
	const calm = !may.has("control") && !may.has("flows");
	const draws = drawsTile(widget);
	const wants = widget.version === 1 ? firstLines(widget, t) : WIDGET_PERMISSIONS.filter((id) => may.has(id)).flatMap((id) => linesOf(id, widget, may, t));
	if (draws) wants.unshift({
		id: "ownDevice",
		icon: "devices_other",
		text: t("ownWidgets.wants.ownDevice"),
		help: t("ownWidgets.wants.ownDeviceHelp"),
		badge: t("ownWidgets.badge.ownDevice")
	});
	if (wants.length === 0) wants.push({
		id: "nothing",
		icon: "widgets",
		text: t("ownWidgets.wants.nothing"),
		help: t("ownWidgets.wants.nothingHelp"),
		badge: t("ownWidgets.badge.readsNothing")
	});
	const badges = new Map(wants.map(({ badge, marked }) => [badge, {
		text: badge,
		...marked ? { marked } : {}
	}]));
	return {
		wants,
		never: widget.version === 1 ? [t("ownWidgets.mayNot")] : [...calm ? [t("ownWidgets.wants.controlsNothing")] : [], t(draws ? "ownWidgets.wants.neverDraws" : "ownWidgets.wants.never")],
		badges: [...badges.values(), ...calm ? [{ text: t("ownWidgets.badge.controlsNothing") }] : []]
	};
}
// src/widgets/widget-file.ts
var WIDGET_FILE_FORMAT = "expressive-home-widget";
var WIDGET_FILE_LIMIT = 1e5;
var MAX_VALUES = 30;
var MAX_TEXTS = 200;
var NAME$1 = 60;
var ABOUT = 200;
var WIDGET_KINDS = [
	"lights",
	"switches",
	"climate",
	"covers",
	"media",
	"household",
	"vehicles",
	"water",
	"cameras",
	"security"
];
var FILE_KINDS = [
	"image",
	"font",
	"icon"
];
var NONE = [];
var drawsKinds = (widget) => (widget.version === 2 ? widget.draws?.kinds : void 0) ?? NONE;
function spanOf(widget) {
	if (widget.version === 2) return widget.sizes;
	return {
		cols: [widget.sizes.includes("single") ? 1 : 2, widget.sizes.includes("wide") ? 4 : 1],
		rows: [1, 3],
		panel: true,
		full: false
	};
}
var ID = /^[a-z0-9][a-z0-9-]{0,39}$/;
var KEY = /^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/;
var ICON = /^[a-z0-9_]{1,40}$/;
var VERSION = /^[0-9A-Za-z.+-]{1,20}$/;
var TYPES = [
	"text",
	"textarea",
	"number",
	"checkbox",
	"dropdown",
	"device",
	"capability",
	"flow"
];
var LATER_TYPES = [
	"devices",
	"zone",
	"class",
	"board",
	"asset",
	"store"
];
var settingTypes = (version) => version === 1 ? TYPES : [...TYPES, ...LATER_TYPES];
var ASKS = {
	device: "devices",
	devices: "devices",
	zone: "devices",
	class: "devices",
	capability: "devices",
	flow: "flows",
	board: "boards",
	asset: "assets",
	store: "storage"
};
var isRecord$1 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var Bad = class extends Error {
	field;
	constructor(field) {
		super(field);
		this.field = field;
	}
};
var bad = (field) => {
	throw new Bad(field);
};
function textOf$1(raw, length, field) {
	const cut = (value) => [...value.trim()].slice(0, length).join("");
	if (typeof raw === "string") {
		const text = cut(raw);
		return text === "" ? field === void 0 ? {} : bad(field) : { en: text };
	}
	const out = {};
	if (isRecord$1(raw)) for (const language of ["en", "nl"]) {
		const value = raw[language];
		if (typeof value === "string" && cut(value) !== "") out[language] = cut(value);
	}
	return field !== void 0 && Object.keys(out).length === 0 ? bad(field) : out;
}
var widgetText = (text, language) => (language === "nl" ? text.nl ?? text.en : text.en ?? text.nl) ?? "";
function plainValue(raw) {
	if (raw === null || typeof raw === "boolean" || typeof raw === "string") return typeof raw === "string" ? raw.slice(0, 500) : raw;
	return typeof raw === "number" && Number.isFinite(raw) ? raw : void 0;
}
var oneOf = (list, raw, field) => list.includes(raw) ? raw : bad(field);
function settingOf(raw, field, types, before) {
	if (!isRecord$1(raw)) return bad(field);
	const id = raw["id"];
	if (typeof id !== "string" || !KEY.test(id) || before.has(id) || raw["type"] === "store" && id !== "store") return bad(`${field}.id`);
	const type = oneOf(types, raw["type"], `${field}.type`);
	const setting = {
		id,
		type,
		title: textOf$1(raw["title"], NAME$1, `${field}.title`)
	};
	const fallback = LATER_TYPES.includes(type) ? void 0 : plainValue(raw["default"]);
	if (fallback !== void 0) setting.default = fallback;
	if (type === "number") {
		if (typeof raw["min"] === "number" && Number.isFinite(raw["min"])) setting.min = raw["min"];
		if (typeof raw["max"] === "number" && Number.isFinite(raw["max"])) setting.max = raw["max"];
	}
	if (type === "dropdown") {
		const values = Array.isArray(raw["values"]) ? raw["values"] : bad(`${field}.values`);
		if (values.length === 0 || values.length > MAX_VALUES) bad(`${field}.values`);
		setting.values = values.map((value, index) => {
			const place = `${field}.values[${index}]`;
			if (!isRecord$1(value) || typeof value["id"] !== "string" || value["id"] === "" || value["id"].length > 40) return bad(place);
			return {
				id: value["id"],
				title: textOf$1(value["title"], NAME$1, place)
			};
		});
	}
	const earlier = (of) => {
		const name = raw[of];
		return typeof name === "string" && before.get(name) === of ? name : bad(`${field}.${of}`);
	};
	if (type === "capability") setting.device = earlier("device");
	if (type === "devices") setting.max = raw["max"] === void 0 ? 12 : whole(raw["max"], 12, `${field}.max`);
	if ((type === "devices" || type === "class") && raw["kind"] !== void 0) setting.kind = oneOf(WIDGET_KINDS, raw["kind"], `${field}.kind`);
	if (type === "class" && raw["zone"] !== void 0) setting.zone = earlier("zone");
	if (type === "asset") setting.file = raw["file"] === void 0 ? "image" : oneOf(FILE_KINDS, raw["file"], `${field}.file`);
	before.set(id, type);
	return setting;
}
var whole = (raw, most, field) => typeof raw === "number" && Number.isInteger(raw) && raw >= 1 && raw <= most ? raw : bad(field);
function sizesOf(raw) {
	const given = raw === void 0 ? {} : isRecord$1(raw) ? raw : bad("sizes");
	const range = (name, most) => {
		const value = given[name];
		const field = `sizes.${name}`;
		if (value === void 0) return [1, most];
		if (!Array.isArray(value) || value.length !== 2) return bad(field);
		const [least, highest] = value.map((one) => whole(one, most, field));
		return least <= highest ? [least, highest] : bad(field);
	};
	const flag = (name) => {
		const value = given[name];
		return value === void 0 ? false : typeof value === "boolean" ? value : bad(`sizes.${name}`);
	};
	return {
		cols: range("cols", 4),
		rows: range("rows", 3),
		panel: flag("panel"),
		full: flag("full")
	};
}
function permissionsIn(raw, settings) {
	const list = (Array.isArray(raw) ? raw : bad("permissions")).map((one) => oneOf(WIDGET_PERMISSIONS, one, "permissions"));
	const has = new Set(list);
	if (has.size !== list.length) bad("permissions");
	if ((has.has("control") || has.has("history")) && !has.has("devices")) bad("permissions");
	if (has.has("storage-away") && (!has.has("storage") || has.has("control") || has.has("flows"))) bad("permissions");
	for (const setting of Array.isArray(settings) ? settings : []) {
		const type = isRecord$1(setting) ? setting["type"] : null;
		const asks = typeof type === "string" && Object.hasOwn(ASKS, type) ? ASKS[type] : void 0;
		if (asks !== void 0 && !has.has(asks)) bad("permissions");
	}
	return list;
}
function drawsIn(raw, permissions, sizes) {
	if (permissions.length > 0) bad("permissions");
	if (sizes.full) bad("sizes.full");
	const draws = isRecord$1(raw["draws"]) ? raw["draws"] : bad("draws");
	const kinds = Array.isArray(draws["kinds"]) && draws["kinds"].length > 0 ? draws["kinds"] : bad("draws.kinds");
	for (const kind of kinds) oneOf(TEMPLATE_KINDS, kind, "draws.kinds");
	if (Array.isArray(raw["settings"]) && raw["settings"].length > 0) bad("settings");
	return { kinds: TEMPLATE_KINDS.filter((kind) => kinds.includes(kind)) };
}
var hasOther = (raw, known) => Array.isArray(raw) && raw.some((one) => typeof one === "string" && !known.includes(one));
var asksMore = (raw, draws) => hasOther(raw["permissions"], WIDGET_PERMISSIONS) || (draws ? isRecord$1(raw["draws"]) && hasOther(raw["draws"]["kinds"], TEMPLATE_KINDS) : raw["draws"] !== void 0);
function textsOf$1(raw) {
	const out = {};
	if (!isRecord$1(raw)) return out;
	for (const language of ["en", "nl"]) {
		const kept = (isRecord$1(raw[language]) ? Object.entries(raw[language]) : []).filter((entry) => KEY.test(entry[0]) && typeof entry[1] === "string").slice(0, MAX_TEXTS);
		if (kept.length > 0) out[language] = Object.fromEntries(kept.map(([key, value]) => [key, value.slice(0, 1e3)]));
	}
	return out;
}
var tooLarge = (value) => JSON.stringify(value).length > WIDGET_FILE_LIMIT;
var taken = (widget) => tooLarge(widget) ? {
	ok: false,
	reason: "too-big"
} : {
	ok: true,
	widget
};
function parseWidgetFile(raw, { draws = true } = {}) {
	if (!isRecord$1(raw) || raw["format"] !== "expressive-home-widget") return {
		ok: false,
		reason: "not-a-widget"
	};
	const version = raw["version"];
	if (typeof version === "number" && version > 2) return {
		ok: false,
		reason: "too-new"
	};
	if (version !== 1 && version !== 2) return {
		ok: false,
		reason: "not-a-widget"
	};
	if (tooLarge(raw)) return {
		ok: false,
		reason: "too-big"
	};
	if (version === 2 && asksMore(raw, draws)) return {
		ok: false,
		reason: "too-new"
	};
	try {
		const id = raw["id"];
		const about = {
			id: typeof id === "string" && ID.test(id) ? id : bad("id"),
			name: textOf$1(raw["name"], NAME$1, "name"),
			description: textOf$1(raw["description"], ABOUT),
			icon: typeof raw["icon"] === "string" && ICON.test(raw["icon"]) ? raw["icon"] : null,
			widgetVersion: typeof raw["widgetVersion"] === "string" && VERSION.test(raw["widgetVersion"]) ? raw["widgetVersion"] : ""
		};
		const body = () => {
			const listed = raw["settings"] === void 0 ? [] : Array.isArray(raw["settings"]) ? raw["settings"] : bad("settings");
			if (listed.length > 12) bad("settings");
			const types = settingTypes(version);
			const before = /* @__PURE__ */ new Map();
			const settings = listed.map((setting, index) => settingOf(setting, `settings[${index}]`, types, before));
			const code = (part) => {
				const text = raw[part];
				return typeof text === "string" ? text : bad(part);
			};
			return {
				settings,
				html: code("html"),
				css: code("css"),
				js: code("js"),
				texts: textsOf$1(raw["texts"])
			};
		};
		if (version === 2) {
			const [permissions, sizes] = [permissionsIn(raw["permissions"], raw["settings"]), sizesOf(raw["sizes"])];
			return taken({
				format: WIDGET_FILE_FORMAT,
				version,
				...about,
				permissions,
				sizes,
				...raw["draws"] === void 0 ? {} : { draws: drawsIn(raw, permissions, sizes) },
				...body()
			});
		}
		if (draws && raw["draws"] !== void 0) bad("draws");
		const sizes = (Array.isArray(raw["sizes"]) ? raw["sizes"] : []).filter((size) => size === "single" || size === "wide");
		return taken({
			format: WIDGET_FILE_FORMAT,
			version,
			...about,
			sizes: sizes.length > 0 ? [...new Set(sizes)] : ["single", "wide"],
			...body()
		});
	} catch (error) {
		if (error instanceof Bad) return Object.defineProperty({
			ok: false,
			reason: "bad-field"
		}, "field", { value: error.field });
		throw error;
	}
}
var UNPACKED_LIMIT = 1e6;
var CODE = /^EW(\d+)\.([A-Za-z0-9_-]+)\.([0-9a-z]+)$/;
var CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
	let c = n;
	for (let k = 0; k < 8; k += 1) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
	return c >>> 0;
});
function crc32(bytes) {
	let crc = 4294967295;
	for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 255] ^ crc >>> 8;
	return (crc ^ 4294967295) >>> 0;
}
function toBase64(bytes) {
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary);
}
function toBase64Url(bytes) {
	return toBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromBase64Url(text) {
	try {
		return Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (char) => char.charCodeAt(0));
	} catch {
		return null;
	}
}
function toWidgetCode(widget) {
	const bytes = new TextEncoder().encode(JSON.stringify(widget));
	return `EW${widget.version}.${toBase64Url(widget.version === 1 ? bytes : deflate(bytes))}.${crc32(bytes).toString(36)}`;
}
var toWidgetFileText = (widget) => `${JSON.stringify(widget, null, 2)}\n`;
function fromWidgetCode(input, reading) {
	const trimmed = input.trim();
	if (trimmed.length > 2e5) return {
		ok: false,
		reason: "too-big"
	};
	if (trimmed.startsWith("{")) try {
		return parseWidgetFile(JSON.parse(trimmed), reading);
	} catch {
		return {
			ok: false,
			reason: "damaged"
		};
	}
	const code = trimmed.replace(/\s+/g, "");
	const match = CODE.exec(code);
	if (!match) return {
		ok: false,
		reason: /^EW\d+\./.test(code) ? "damaged" : "not-a-widget"
	};
	const version = Number(match[1]);
	if (version > 2) return {
		ok: false,
		reason: "too-new"
	};
	const given = fromBase64Url(match[2]);
	if (!given || toBase64Url(given) !== match[2]) return {
		ok: false,
		reason: "damaged"
	};
	const bytes = version === 2 ? inflate(given, UNPACKED_LIMIT) : given;
	if (!bytes || crc32(bytes).toString(36) !== match[3]) return {
		ok: false,
		reason: "damaged"
	};
	try {
		return parseWidgetFile(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)), reading);
	} catch {
		return {
			ok: false,
			reason: "damaged"
		};
	}
}
// src/widgets/embedded-pictures.ts
function typeOf({ bytes, said }) {
	const sniffed = sniff(bytes);
	if (sniffed === "heic") return "avif";
	if (sniffed !== "other" && sniffed !== "font" && sniffed !== "woff2") return sniffed;
	const name = said.toLowerCase().replace(/^jpg$/, "jpeg").replace(/\+xml$/, "");
	return [
		"jpeg",
		"png",
		"webp",
		"gif",
		"avif",
		"svg"
	].find((type) => type === name) ?? null;
}
function textsOf(widget) {
	const texts = Object.values(widget.texts).flatMap((all) => Object.values(all));
	return [...[
		"html",
		"css",
		"js"
	].map((where) => ({
		where,
		code: widget[where]
	})), ...texts.map((text, index) => ({
		where: "text",
		code: JSON.stringify(text),
		line: index + 1
	}))];
}
function picturesIn(widget) {
	return textsOf(widget).flatMap(({ where, code, line }) => {
		let [lines, at] = [1, 0];
		return [...picturesWritten(code)].flatMap((picture) => {
			for (; at < picture.from; at += 1) if (code[at] === "\n") lines += 1;
			const type = typeOf(picture);
			return type ? [{
				where,
				line: line ?? lines,
				type,
				place: holdsPhotoData(picture.bytes)
			}] : [];
		});
	});
}
function joined(parts) {
	const all = parts.map((part) => typeof part === "string" ? Uint8Array.from(part, (letter) => letter.charCodeAt(0)) : part);
	const whole = new Uint8Array(all.reduce((sum, { length }) => sum + length, 0));
	let at = 0;
	for (const part of all) {
		whole.set(part, at);
		at += part.length;
	}
	return whole;
}
var NOTES = /* @__PURE__ */ new Set([
	"e1",
	"ed",
	"fe",
	"eXIf",
	"iTXt",
	"tEXt",
	"zTXt",
	"tIME",
	"EXIF",
	"XMP ",
	"after"
]);
var turnNote = (way) => `MM\0\x2a\0\0\0\x08\0\x01\x01\x12\0\x03\0\0\0\x01\0${String.fromCharCode(way)}\0\0\0\0\0\0`;
var TURNED = {
	e1: (note) => joined([
		[
			255,
			225,
			0,
			8 + note.length
		],
		"Exif\0\0",
		note
	]),
	eXIf(note) {
		const piece = joined([
			[
				0,
				0,
				0,
				note.length
			],
			"eXIf",
			note,
			[
				0,
				0,
				0,
				0
			]
		]);
		new DataView(piece.buffer).setUint32(8 + note.length, crc32(piece.subarray(4, 8 + note.length)));
		return piece;
	},
	EXIF: (note) => joined([
		"EXIF",
		[
			note.length,
			0,
			0,
			0
		],
		note
	])
};
var HAS_NOTE = 8;
function withoutNotes(bytes) {
	const kept = [];
	let [at, turned, whole] = [
		0,
		false,
		false
	];
	for (const { name, from, to, holds } of picturePieces(bytes)) {
		if (name === "end") whole = true;
		const turn = Object.hasOwn(TURNED, name) ? turnIn(holds) : null;
		if (turn?.alone) turned = true;
		if (!NOTES.has(name) || turn?.alone) continue;
		kept.push(bytes.subarray(at, from));
		if (turn && turn.way > 1) {
			kept.push(TURNED[name](turnNote(turn.way)));
			turned = true;
		}
		at = to;
	}
	if (at === 0 || !whole) return null;
	const clean = joined([...kept, bytes.subarray(at)]);
	if (clean[0] === 82) {
		new DataView(clean.buffer).setUint32(4, clean.length - 8, true);
		if (String.fromCharCode(...clean.subarray(12, 16)) === "VP8X") clean[20] = clean[20] & -13 | (turned ? HAS_NOTE : 0);
	}
	return clean;
}
function withoutPlaces(widget) {
	let cleaned = 0;
	const cleanText = (code) => {
		const kept = [];
		let at = 0;
		for (const { from, to, head, bytes, all } of picturesWritten(code)) {
			const clean = all ? withoutNotes(bytes) : null;
			if (!clean) continue;
			kept.push(code.slice(at, from), head, toBase64(clean));
			at = to;
			cleaned += 1;
		}
		return at === 0 ? code : [...kept, code.slice(at)].join("");
	};
	const texts = Object.fromEntries(Object.entries(widget.texts).map(([language, all]) => [language, Object.fromEntries(Object.entries(all).map(([key, text]) => [key, JSON.parse(cleanText(JSON.stringify(text)))]))]));
	const after = {
		...widget,
		html: cleanText(widget.html),
		css: cleanText(widget.css),
		js: cleanText(widget.js),
		texts
	};
	return cleaned > 0 ? {
		widget: after,
		cleaned
	} : {
		widget,
		cleaned
	};
}
// src/widgets/workbench/read-code.ts
var Pen = class {
	code;
	at = 0;
	pieces = [];
	constructor(code) {
		this.code = code;
	}
	to(end, ink) {
		const stop = Math.min(end, this.code.length);
		if (stop <= this.at) return;
		const last = this.pieces.at(-1);
		if (last?.ink === ink) last.end = stop;
		else this.pieces.push({
			end: stop,
			ink
		});
		this.at = stop;
	}
	here(pattern) {
		pattern.lastIndex = this.at;
		return pattern.exec(this.code)?.[0] ?? "";
	}
	pastText({ escape, breaks }) {
		const { code } = this;
		const quote = code[this.at];
		for (let i = this.at + 1; i < code.length;) {
			const c = code[i];
			if (c === quote) return {
				end: i + 1,
				whole: true
			};
			if (breaks.includes(c)) return {
				end: i,
				whole: false
			};
			if (c === "\\") {
				escape.lastIndex = i;
				i += escape.exec(code)?.[0].length ?? 1;
			} else i += 1;
		}
		return {
			end: code.length,
			whole: false
		};
	}
	past(word, from) {
		const found = this.code.indexOf(word, from);
		return found < 0 ? {
			end: this.code.length,
			whole: false
		} : {
			end: found + word.length,
			whole: true
		};
	}
};
var holdsCode = (one) => one.mark === "{" || one.mark === "${";
function countBrackets(faults) {
	const open = [];
	const tell = (what, one) => {
		if (faults.length === 0) faults.push({
			what,
			at: one.at,
			mark: one.mark
		});
	};
	return {
		open: (one) => {
			open.push(one);
		},
		last: () => open.at(-1),
		tell,
		close(mark, at) {
			if (mark === "}") {
				let inner;
				for (let one = open.pop(); one; one = open.pop()) {
					if (holdsCode(one)) {
						if (inner) tell("open", inner);
						return one;
					}
					inner ??= one;
				}
				tell("close", {
					mark,
					at
				});
				return;
			}
			const partner = mark === ")" ? "(" : "[";
			const last = open.at(-1);
			if (last?.mark === partner) return open.pop();
			if (faults.length === 0) {
				let other = open.length - 1;
				while (other >= 0 && !holdsCode(open[other]) && open[other].mark !== partner) other -= 1;
				if (last && open[other]?.mark === partner) tell("open", last);
				else tell("close", {
					mark,
					at
				});
			}
		},
		end() {
			const missed = open.findIndex((one, at) => one.afterValue === true && open[at - 1] !== void 0 && !holdsCode(open[at - 1]));
			const one = missed > 0 ? open[missed - 1] : open.at(-1);
			if (one) tell("open", one);
		}
	};
}
var WORDS$1 = new Set("async await break case catch class const continue debugger default delete do else export extends false finally for function if import in instanceof let new null of return static super switch this throw true try typeof var void while with yield".split(" "));
var VALUES = /* @__PURE__ */ new Set([
	"false",
	"null",
	"super",
	"this",
	"true"
]);
var CONDITIONS = /* @__PURE__ */ new Set([
	"for",
	"if",
	"while",
	"with"
]);
var BEFORE_CODE = /* @__PURE__ */ new Set([
	"",
	";",
	"{",
	"}",
	")",
	"=>",
	"do",
	"else",
	"finally",
	"try"
]);
var SCRIPT_TEXT = {
	escape: /\\(?:\r\n|[^])/y,
	breaks: "\n\r"
};
var SPACE = /\s+/y;
var NAME = /(?:[\w$]|[^\x00-\x7f\s])+/y;
var NUMBER$1 = /(?:0[xob][\da-f_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?)n?/iy;
var SIGN = /\.{3}|\?\.(?!\d)|\+\+|--|=>|[^]/y;
var FLAGS = /[a-z]*/iy;
function readScript(pen, faults) {
	const { code } = pen;
	const brackets = countBrackets(faults);
	let before = "";
	let value = false;
	const is = (what, ended) => {
		before = what;
		value = ended;
	};
	let patience = code.length * 4 + 1e3;
	const template = (from, start) => {
		for (let i = from; i < code.length; i += 1) {
			const c = code[i];
			if (c === "\\") i += 1;
			else if (c === "`") {
				pen.to(i + 1, "text");
				is("`", true);
				return;
			} else if (c === "$" && code[i + 1] === "{") {
				pen.to(i, "text");
				pen.to(i + 2, "mark");
				brackets.open({
					mark: "${",
					at: i,
					template: start
				});
				is("(", false);
				return;
			}
		}
		const outer = brackets.last();
		if (from === start + 1 && value && outer?.mark === "${") brackets.tell("open", outer);
		else faults.push({
			at: start,
			what: "text",
			mark: "`"
		});
		pen.to(code.length, "text");
	};
	const pastPattern = () => {
		let among = false;
		let i = pen.at + 1;
		for (; i < code.length && patience > 0; i += 1, patience -= 1) {
			const c = code[i];
			if (c === "\n" || c === "\r") return null;
			if (c === "\\") i += 1;
			else if (c === "[") among = true;
			else if (c === "]") among = false;
			else if (c === "/" && !among) {
				FLAGS.lastIndex = i + 1;
				return i + 1 + FLAGS.exec(code)[0].length;
			}
		}
		return null;
	};
	while (pen.at < code.length) {
		const at = pen.at;
		const c = code[at];
		const space = pen.here(SPACE);
		if (space) {
			pen.to(at + space.length, "plain");
			continue;
		}
		if (c === "/" && code[at + 1] === "/") {
			const end = /[\r\n\u2028\u2029]/g;
			end.lastIndex = at;
			pen.to(end.exec(code)?.index ?? code.length, "comment");
			continue;
		}
		if (c === "/" && code[at + 1] === "*") {
			const { end, whole } = pen.past("*/", at + 2);
			if (!whole) faults.push({
				at,
				what: "comment",
				mark: "/*"
			});
			pen.to(end, "comment");
			continue;
		}
		if (c === "\"" || c === "'") {
			const { end, whole } = pen.pastText(SCRIPT_TEXT);
			if (!whole && !(value && faults.at(-1)?.mark === c)) faults.push({
				at,
				what: "text",
				mark: c
			});
			pen.to(end, "text");
			is(c, true);
			continue;
		}
		if (c === "`") {
			template(at + 1, at);
			continue;
		}
		if (c === "/" && !value) {
			const end = pastPattern();
			if (end !== null) {
				pen.to(end, "text");
				is("/", true);
				continue;
			}
		}
		const number = pen.here(NUMBER$1);
		if (number) {
			pen.to(at + number.length, "number");
			is("0", true);
			continue;
		}
		const name = pen.here(NAME);
		if (name) {
			const word = WORDS$1.has(name) && before !== "." && before !== "?.";
			pen.to(at + name.length, word ? "word" : name === "Homey" ? "name" : "plain");
			if (word) is(name, VALUES.has(name));
			else is("a", true);
			continue;
		}
		const sign = pen.here(SIGN);
		pen.to(at + sign.length, "mark");
		if (sign === "(" || sign === "[" || sign === "{") {
			brackets.open({
				mark: sign,
				at,
				condition: CONDITIONS.has(before),
				object: !value && !BEFORE_CODE.has(before),
				afterValue: sign === "{" && value && before !== ")"
			});
			is(sign, false);
		} else if (sign === ")" || sign === "]" || sign === "}") {
			const one = brackets.close(sign, at);
			if (one?.template !== void 0) template(at + 1, one.template);
			else is(sign, sign === "}" ? one?.object === true : one?.condition !== true);
		} else if (sign !== "++" && sign !== "--") is(sign, false);
	}
	brackets.end();
}
var CSS_NAME = "(?:[-\\w\\0]|[^\\x00-\\x7f]|\\\\(?:[\\da-fA-F]{1,6}(?:\\r\\n|[ \\t\\n\\r\\f])?|[^\\n\\r\\f\\da-fA-F]))";
var CSS_NUMBER = "[+-]?\\d*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?";
var CSS_TEXT = {
	escape: /\\(?:[\da-f]{1,6}(?:\r\n|[ \t\n\r\f])?|\r\n|[^])/iy,
	breaks: "\n\r\f"
};
var SHAPES = {
	space: /[ \t\n\r\f]+/y,
	ident: new RegExp(`${CSS_NAME}+`, "y"),
	at: new RegExp(`@${CSS_NAME}+`, "y"),
	hash: new RegExp(`#${CSS_NAME}+`, "y"),
	number: new RegExp(CSS_NUMBER, "y"),
	percentage: new RegExp(`${CSS_NUMBER}%`, "y"),
	dimension: new RegExp(`${CSS_NUMBER}${CSS_NAME}+`, "y")
};
function readStyle(pen, faults) {
	const { code } = pen;
	const brackets = countBrackets(faults);
	const tokens = tokenize(code);
	const heads = new Array(tokens.length);
	for (let i = tokens.length - 1, head = false; i >= 0; i -= 1) {
		const { type } = tokens[i];
		if (type === "{" || type === "}" || type === "semicolon") head = type === "{";
		heads[i] = head;
	}
	const comments = () => {
		while (code.startsWith("/*", pen.at)) {
			const { end, whole } = pen.past("*/", pen.at + 2);
			if (!whole) faults.push({
				at: pen.at,
				what: "comment",
				mark: "/*"
			});
			pen.to(end, "comment");
		}
	};
	let property = true;
	let broken = false;
	for (const [index, { type }] of tokens.entries()) {
		comments();
		const { at } = pen;
		const head = heads[index];
		if (type === "string" || type === "bad-string") {
			const { end, whole } = pen.pastText(CSS_TEXT);
			if (!whole && !broken) faults.push({
				at,
				what: "text",
				mark: code[at]
			});
			broken ||= !whole;
			pen.to(end, "text");
			if (type === "bad-string") pen.to(end + (code.startsWith("\r\n", end) ? 2 : 1), "plain");
			continue;
		}
		if (type === "url" || type === "bad-url") {
			let end = code.indexOf("(", at) + 1;
			while (end < code.length && code[end] !== ")") end += code[end] === "\\" ? 2 : 1;
			if (!(end < code.length && (type === "url" || !/[{}\n\r\f]/.test(code.slice(at, end))))) brackets.tell("open", {
				mark: "(",
				at: code.indexOf("(", at)
			});
			pen.to(end + 1, "text");
			continue;
		}
		if (type === "function") {
			pen.to(at + pen.here(SHAPES.ident).length, head ? "name" : "plain");
			brackets.open({
				mark: "(",
				at: pen.at
			});
			pen.to(pen.at + 1, "mark");
			continue;
		}
		const shape = SHAPES[type];
		if (shape) {
			const ink = type === "space" ? "plain" : type === "at" ? "word" : type === "ident" ? head ? "name" : property ? "word" : "plain" : type === "hash" && head ? "name" : "number";
			pen.to(at + pen.here(shape).length, ink);
			continue;
		}
		pen.to(at + 1, "mark");
		if (type === "(" || type === "[" || type === "{") brackets.open({
			mark: type,
			at
		});
		if (type === ")" || type === "]" || type === "}") brackets.close(type, at);
		if (type === "colon") property = false;
		if (type === "{" || type === "}" || type === "semicolon") {
			property = true;
			broken = false;
		}
	}
	comments();
	brackets.end();
}
var TAG = /<\/?[a-z][^\s/>]*/iy;
var NOTE = /<[!?]/y;
var ATTRIBUTE = /[^\s/>=]+/y;
var UNQUOTED = /[^\s>]+/y;
var RAW = /* @__PURE__ */ new Set([
	"script",
	"style",
	"textarea",
	"title"
]);
function readPage(pen) {
	const { code } = pen;
	while (pen.at < code.length) {
		if (code.startsWith("<!--", pen.at)) {
			pen.to(pen.past("-->", pen.at + 4).end, "comment");
			continue;
		}
		if (pen.here(NOTE)) {
			pen.to(pen.past(">", pen.at).end, "comment");
			continue;
		}
		const tag = pen.here(TAG);
		if (!tag) {
			const next = code.indexOf("<", pen.at + 1);
			pen.to(next < 0 ? code.length : next, "plain");
			continue;
		}
		const slash = tag[1] === "/" ? 2 : 1;
		pen.to(pen.at + slash, "mark");
		pen.to(pen.at + tag.length - slash, "name");
		let given = false;
		while (pen.at < code.length && code[pen.at] !== ">") {
			const c = code[pen.at];
			const space = pen.here(SPACE);
			if (space) pen.to(pen.at + space.length, "plain");
			else if (given && (c === "\"" || c === "'")) {
				pen.to(pen.past(c, pen.at + 1).end, "text");
				given = false;
			} else if (given) {
				pen.to(pen.at + pen.here(UNQUOTED).length, "text");
				given = false;
			} else {
				const name = pen.here(ATTRIBUTE);
				given = c === "=";
				pen.to(pen.at + (name.length || 1), name ? "word" : "mark");
			}
		}
		pen.to(pen.at + 1, "mark");
		const raw = tag.slice(1).toLowerCase();
		if (RAW.has(raw)) {
			const end = new RegExp(`</${raw}`, "gi");
			end.lastIndex = pen.at;
			pen.to(end.exec(code)?.index ?? code.length, "plain");
		}
	}
}
function readCode(code, kind) {
	const pen = new Pen(code);
	const found = [];
	if (kind === "html") readPage(pen);
	else if (kind === "css") readStyle(pen, found);
	else readScript(pen, found);
	pen.to(code.length, "plain");
	const starts = [0];
	for (const { index, 0: { length } } of code.matchAll(/\r\n|\r|\n/g)) starts.push(index + length);
	const lines = [];
	const faults = [];
	found.sort((a, b) => a.at - b.at);
	let piece = 0;
	for (const [line, start] of starts.entries()) {
		const end = starts[line + 1] ?? code.length;
		const runs = [];
		for (let at = start; at < end;) {
			const { end: until, ink } = pen.pieces[piece];
			runs.push({
				text: code.slice(at, Math.min(until, end)),
				ink
			});
			at = Math.min(until, end);
			if (until <= end) piece += 1;
		}
		lines.push(runs);
		const last = line === starts.length - 1;
		for (; faults.length < found.length && (last || found[faults.length].at < end);) {
			const { at, what, mark } = found[faults.length];
			faults.push({
				line: line + 1,
				column: at - start + 1,
				what,
				mark
			});
		}
	}
	return {
		lines,
		faults
	};
}
// src/widgets/flag-notes.ts
var MOST = 20;
var doing = (js) => readCode(js, "js").lines.flat().map(({ text, ink }) => ink === "comment" ? " " : ink === "text" ? "\"" : text).join("");
var NUMBER = /\d[\d_]*(?:\.\d+)?(?:e\d+)?/;
var SUM = new RegExp(String.raw`^${NUMBER.source}(?:\s*[*/]\s*${NUMBER.source})*$`, "i");
function numberOf$1(written) {
	if (!SUM.test(written)) return null;
	let all = 1;
	for (const [, sign, digits = ""] of written.matchAll(/([*/]?)\s*([^\s*/]+)/g)) {
		const one = Number(digits.replaceAll("_", ""));
		all = sign === "/" ? all / one : all * one;
	}
	return Number.isFinite(all) ? all : null;
}
function clocksIn(code) {
	const clocks = [];
	const open = [];
	for (const { index, 0: mark } of code.matchAll(/(?<![\w$])setInterval\s*\(|[([{}\]),]/g)) if (mark === ",") {
		const { clock, commas } = open.at(-1) ?? {
			clock: null,
			commas: []
		};
		if (clock !== null && commas.length < 2) commas.push(index);
	} else if (/[([{]$/.test(mark)) open.push({
		clock: mark.length > 1 ? index : null,
		commas: []
	});
	else {
		const done = open.pop();
		if (!done || done.clock === null) continue;
		const [from = index, to = index] = done.commas;
		const written = code.slice(from + 1, to).trim();
		clocks.push({
			at: done.clock,
			ms: written === "" ? 0 : numberOf$1(written)
		});
	}
	for (const { clock } of open) if (clock !== null) clocks.push({
		at: clock,
		ms: null
	});
	return clocks.sort((a, b) => a.at - b.at).map(({ ms }) => ms);
}
function notesOf(widget) {
	const code = doing(widget.js);
	return [...[...new Set(clocksIn(code))].slice(0, MOST).map((ms) => ({
		id: "ticks",
		ms
	})), .../(?<![\w$])requestAnimationFrame(?![\w$])/.test(code) ? [{ id: "animates" }] : []];
}
function codeLines(widget) {
	return [
		widget.html,
		widget.css,
		widget.js
	].reduce((all, code) => all + (code.trim() === "" ? 0 : code.trimEnd().split(/\r\n|\r|\n/).length), 0);
}
var flagText = ({ flag, part, line }, t) => t("flagNote.at", {
	text: flag === "photo-data" ? t("flagNote.photo") : t(`workbench.flag.${flag}`),
	where: t(`workbench.tab.${part}`),
	line
});
function everyText(ms, locale) {
	const [unit, size] = ms % 6e4 === 0 ? ["minute", 6e4] : ms >= 1e3 ? ["second", 1e3] : ["millisecond", 1];
	const parts = new Intl.NumberFormat(locale, {
		style: "unit",
		unit,
		unitDisplay: "long",
		maximumFractionDigits: 1
	}).formatToParts(ms / size);
	return (parts.filter(({ type }) => type !== "unit" && type !== "literal").map(({ value }) => value).join("") === "1" ? parts.filter(({ type }) => type === "unit") : parts).map(({ value }) => value).join("");
}
function noteText(note, t) {
	if (note.id === "animates") return t("flagNote.animates");
	return note.ms !== null && note.ms > 0 ? t("flagNote.ticks", { time: everyText(note.ms, t.locale) }) : t("flagNote.ticksUnknown");
}
// src/widgets/widget-kind.ts
var WHOLE_WIDTH = 4;
function sortsOf(widget) {
	if (drawsKinds(widget).length > 0) return ["draws"];
	const { cols: [least], full } = spanOf(widget);
	return [...full && least >= WHOLE_WIDTH ? [] : ["tile"], ...full ? ["full"] : []];
}
var NAMED = 3;
function sortBadges(widget, t) {
	const names = drawsKinds(widget).map((kind) => {
		const name = t(`css.kind.${kind}`);
		return name.charAt(0).toLowerCase() + name.slice(1);
	});
	const kinds = [names.slice(0, NAMED).join(", "), ...names.length > NAMED ? [t("chip.more", { n: names.length - NAMED })] : []].join(" ");
	return sortsOf(widget).map((sort) => t(SORT_BADGES[sort], { kinds }));
}
var widgetMinimumApp = (widget) => widget.version === 2 ? "1.9.0" : "1.1.0";
// theme-gallery-src/form.ts
function answersIn(body) {
	const sections = /* @__PURE__ */ new Map();
	let current = null;
	for (const raw of body.replace(/\r\n?/g, "\n").split("\n")) {
		const heading = /^###\s+(.+?)\s*$/.exec(raw);
		if (heading) {
			const label = heading[1].toLowerCase();
			current = sections.has(label) ? null : [];
			if (current) sections.set(label, current);
			continue;
		}
		current?.push(raw);
	}
	return (label) => {
		const text = (sections.get(label.toLowerCase()) ?? []).filter((line) => !/^\s*(?:```|~~~)/.test(line)).join("\n").trim();
		return text === "_No response_" ? "" : text;
	};
}
var isTicked = (answer) => /^\s*-\s*\[[xX]\]/m.test(answer);
var GITHUB_NAME = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
var isGitHubNumber = (issue) => Number.isSafeInteger(issue) && issue > 0;
var SENDER_REASONS = Object.freeze({
	"bad-maker": {
		en: "The name of the sender is not a GitHub name.",
		nl: "De naam van de afzender is geen GitHub-naam."
	},
	"bad-issue": {
		en: "The number of the form is not a number.",
		nl: "Het nummer van het formulier is geen nummer."
	}
});
var ADDRESS = /^(?:[a-z][a-z0-9+.-]*:\/\/|www\.)|@|^[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]+)*\.[a-z]{2,}(?:[/:?#].*)?$/iu;
var NOT_ALLOWED = /[^\p{L}\p{M}\p{Nd} .,'\-():!?]|\p{Default_Ignorable_Code_Point}/gu;
var ADDRESS_AFTER = /^www|[^\p{L}\p{M}\p{N}]www|[\p{L}\p{N}]\p{M}*\.\p{M}*\p{L}\p{M}*\p{L}|^gh-\d+$|^(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}$/iu;
var bare = (word) => word.replace(/^[('"[\-.,!?:;]+/, "").replace(/['".,!?:;)\]]+$/, "");
var PICTURE_NAME = /:(?=[^\s:]+:)/g;
function cleanText(text, limit) {
	return text.normalize("NFC").replace(/[\u2018\u2019]/g, "'").split(/\s+/).filter((word) => word !== "" && !ADDRESS.test(bare(word))).map((word) => word.replace(NOT_ALLOWED, "").replace(PICTURE_NAME, "")).filter((word) => word !== "" && !ADDRESS_AFTER.test(bare(word))).join(" ").trim().slice(0, limit).trim();
}
var saysSomething = (text) => /[\p{L}\p{Nd}]/u.test(text);
// theme-gallery-src/check-widget.ts
var WIDGET_FIELDS = {
	code: "Share code",
	sentence: "Short sentence",
	license: "License"
};
var SENTENCE_LENGTH = 200;
var WIDGET_REASONS = Object.freeze({
	"no-license": {
		en: "Tick the box for the MIT licence: a widget in the gallery may be used and changed by everyone.",
		nl: "Zet het vinkje voor de MIT-licentie: een widget in de galerij mag iedereen gebruiken en aanpassen."
	},
	"no-sentence": {
		en: `Write one short sentence of at most 200 characters about what the widget shows or does.`,
		nl: `Schrijf één korte zin van hooguit 200 tekens over wat de widget laat zien of doet.`
	},
	"not-a-widget": {
		en: "This is not the code of a widget. It starts with EW.",
		nl: "Dit is niet de code van een widget. Hij begint met EW."
	},
	"too-new": {
		en: "This widget is for a newer version of Expressive Home than this check knows.",
		nl: "Deze widget is voor een nieuwere versie van Expressive Home dan deze controle kent."
	},
	"too-big": {
		en: `Too big to send in: at most ${GALLERY_CODE_LIMIT.toLocaleString("en-GB")} characters of code. Make the pictures smaller or put them in Files.`,
		nl: `Te groot om in te sturen: hooguit ${GALLERY_CODE_LIMIT.toLocaleString("nl-NL")} tekens code. Maak de plaatjes kleiner of zet ze in Bestanden.`
	},
	"damaged": {
		en: "The code is damaged. Copy it once more, all of it.",
		nl: "De code is beschadigd. Kopieer hem nog eens helemaal."
	},
	"bad-field": {
		en: "Something in the widget file is not right: {field}.",
		nl: "Er klopt iets niet in het widgetbestand: {field}."
	},
	"id-taken": {
		en: "Another maker already has a widget with the id “{id}”. Choose another id and send it in again.",
		nl: "Een andere maker heeft al een widget met het kenmerk “{id}”. Kies een ander kenmerk en stuur hem opnieuw in."
	},
	"not-newer": {
		en: "The gallery already has version {version}. Give a new version a higher number.",
		nl: "De galerij heeft versie {version} al. Geef een nieuwe versie een hoger nummer."
	},
	"does-not-start": {
		en: "The widget did not start within 10 seconds on the example house. Does it call Homey.ready()?",
		nl: "De widget startte niet binnen 10 seconden op het voorbeeldhuis. Roept hij Homey.ready() aan?"
	},
	...SENDER_REASONS
});
function refuseWidget(reason, about = {}) {
	const { en, nl } = WIDGET_REASONS[reason];
	return {
		ok: false,
		reason,
		message: [en, nl].map((text) => text.replace(/\{(\w+)\}/g, (_, name) => about[name] ?? "–")).join("\n\n")
	};
}
var TRIAL_KINDS = [
	"fetch",
	"xhr",
	"socket",
	"events",
	"peer",
	"beacon",
	"request"
];
var MOST_FRAMES = 99;
var widgetJson = (widget) => toWidgetFileText(widget);
function codeOfWidget(stored) {
	const parsed = parseWidgetFile(stored);
	if (!parsed.ok) throw new Error(`Not a widget: ${parsed.reason} ${parsed.field ?? ""}`.trim());
	return toWidgetCode(parsed.widget);
}
function checkJson({ check, app, id, maker, makerId, sentence, issue, added, changed, widgetVersion, format, size, sum, lines, flags, notes, pictures, trial }) {
	return `${JSON.stringify({
		check,
		app,
		id,
		maker,
		makerId,
		sentence,
		issue,
		added,
		changed,
		widgetVersion,
		format,
		size,
		sum,
		lines,
		flags,
		notes,
		pictures,
		trial
	}, null, 2)}\n`;
}
function foundIn(widget, { app, maker, makerId, sentence, issue, cleaned }) {
	const file = new TextEncoder().encode(widgetJson(widget));
	return {
		check: 1,
		app,
		id: widget.id,
		maker,
		makerId,
		sentence,
		issue,
		widgetVersion: widget.widgetVersion,
		format: widget.version,
		size: file.length,
		sum: crc32(file).toString(36),
		lines: codeLines(widget),
		flags: redFlags(widget),
		notes: notesOf(widget),
		pictures: {
			found: picturesIn(widget).length,
			cleaned
		}
	};
}
var numbersOf = (version) => (/^\D?(\d+(?:\.\d+)*)/.exec(version)?.[1] ?? "0").split(".").map(BigInt);
function isNewer(now, was) {
	const [after, before] = [numbersOf(now), numbersOf(was)];
	for (let at = 0; at < Math.max(after.length, before.length); at += 1) {
		const [one, other] = [after[at] ?? 0n, before[at] ?? 0n];
		if (one !== other) return one > other;
	}
	return false;
}
var versionText = (version) => cleanText(version, version.length) || "–";
function checkWidgetSubmission({ body, maker, makerId, issue, taken }) {
	if (!isGitHubNumber(issue)) return refuseWidget("bad-issue");
	if (!GITHUB_NAME.test(maker) || !isGitHubNumber(makerId)) return refuseWidget("bad-maker");
	const answer = answersIn(body);
	if (!isTicked(answer(WIDGET_FIELDS.license))) return refuseWidget("no-license");
	const sentence = [1, 2].reduce((text) => cleanText(text, Infinity), answer(WIDGET_FIELDS.sentence));
	if (!saysSomething(sentence) || sentence.length > 200) return refuseWidget("no-sentence");
	const given = answer(WIDGET_FIELDS.code).replace(/\s+/g, "");
	if (!/^EW\d/.test(given)) return refuseWidget("not-a-widget");
	if (given.length > 6e4) return refuseWidget("too-big");
	const parsed = fromWidgetCode(given, { draws: true });
	if (!parsed.ok) return refuseWidget(parsed.reason, { field: parsed.field ?? "" });
	const { widget: clean, cleaned } = withoutPlaces(parsed.widget);
	const again = parseWidgetFile(clean, { draws: true });
	if (!again.ok) return refuseWidget(again.reason, { field: again.field ?? "" });
	const { widget } = again;
	const there = taken(widget.id);
	if (there && there.makerId !== makerId) return refuseWidget("id-taken", { id: widget.id });
	if (there && !isNewer(widget.widgetVersion, there.widgetVersion)) return refuseWidget("not-newer", { version: versionText(there.widgetVersion) });
	const code = toWidgetCode(widget);
	if (code.length > 6e4) return refuseWidget("too-big");
	return {
		ok: true,
		widget,
		code,
		folder: widget.id,
		found: foundIn(widget, {
			app: "1.9.0",
			maker,
			makerId,
			sentence,
			issue,
			cleaned
		})
	};
}
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isCount = (value, most) => Number.isSafeInteger(value) && value >= 0 && value <= most;
var hasOnly = (value, names) => Object.keys(value).length === names.length && names.every((name) => Object.hasOwn(value, name));
function trialOf(raw) {
	if (!isRecord(raw) || !hasOnly(raw, [
		"started",
		"frames",
		"left",
		"tried"
	])) return null;
	const { started, frames, left, tried } = raw;
	if (typeof started !== "boolean" || typeof left !== "boolean" || !isCount(frames, MOST_FRAMES) || !Array.isArray(tried)) return null;
	if (!tried.every((kind) => TRIAL_KINDS.includes(kind))) return null;
	return {
		started,
		frames,
		left,
		tried: TRIAL_KINDS.filter((kind) => tried.includes(kind))
	};
}
function readJson(text) {
	try {
		return JSON.parse(text);
	} catch {
		return null;
	}
}
var isDay = (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
function recheckWidget(widgetText, checkText) {
	const parsed = parseWidgetFile(readJson(widgetText), { draws: true });
	const said = readJson(checkText);
	if (!parsed.ok || !isRecord(said)) return null;
	const { widget } = parsed;
	if (widgetJson(widget) !== widgetText || withoutPlaces(widget).cleaned > 0 || toWidgetCode(widget).length > 6e4) return null;
	const { app, maker, makerId, sentence, issue, added, changed, pictures } = said;
	const cleaned = isRecord(pictures) ? pictures["cleaned"] : null;
	const trial = trialOf(said["trial"]);
	if (typeof app !== "string" || !/^\d+\.\d+\.\d+$/.test(app) || typeof maker !== "string" || !GITHUB_NAME.test(maker) || !isGitHubNumber(makerId)) return null;
	if (issue !== 0 && !isGitHubNumber(issue)) return null;
	if (typeof sentence !== "string" || !saysSomething(sentence) || cleanText(sentence, 200) !== sentence) return null;
	if (!isDay(added) || changed !== void 0 && !isDay(changed) || !trial?.started) return null;
	const found = foundIn(widget, {
		app,
		maker,
		makerId,
		sentence,
		issue,
		cleaned: isCount(cleaned, Infinity) ? cleaned : 0
	});
	const { flags, notes } = said;
	if (!Array.isArray(flags) || !Array.isArray(notes)) return null;
	const check = {
		...found,
		added,
		...changed === void 0 ? {} : { changed },
		trial
	};
	return found.pictures.cleaned <= found.pictures.found && checkJson({
		...check,
		flags,
		notes
	}) === checkText ? {
		widget,
		check
	} : null;
}
function wordsIn(language, words) {
	const say = (key, params = {}) => {
		const text = words[key];
		if (text === void 0) throw new Error(`No words for ${key}`);
		return text.replace(/\{(\w+)\}/g, (whole, name) => name in params ? String(params[name]) : whole);
	};
	return Object.assign(say, {
		language,
		locale: language === "nl" ? "nl-NL" : "en-GB"
	});
}
var SAY = {
	en: wordsIn("en", en),
	nl: wordsIn("nl", nl)
};
var inBoth = (tell) => ({
	en: tell(SAY.en),
	nl: tell(SAY.nl)
});
var both = (texts) => texts.en === texts.nl ? texts.en : `${texts.en} / ${texts.nl}`;
var plain = (text, language) => {
	const said = widgetText(text, language);
	const clean = cleanText(said, said.length);
	return saysSomething(clean) ? clean : "";
};
var nameOf = (widget) => inBoth(({ language }) => plain(widget.name, language) || widget.id);
var aboutOf = (widget, { sentence }) => inBoth(({ language }) => plain({ [language]: widget.description[language] }, language) || sentence);
var WORDS = {
	en: {
		file: (format) => `The file is right (format ${format}) and was read by the dashboard’s own code`,
		readable: (lines) => `Code to read: ${lines} ${lines === 1 ? "line" : "lines"}, nothing packed or hidden seen`,
		noFlags: "No red flags seen: the code does not name fetch, WebSocket, a second frame, a connection or a password field",
		calm: "In ten seconds on the example house, without a network: no second frame and no connection seen",
		frame: "In the trial: a second frame",
		left: "In the trial: opened another page",
		tried: (list) => `In the trial: tried to connect (${list})`,
		pictures: "No place data seen in the pictures in the file",
		know: (text) => `Good to know: ${text}`,
		address: "an address",
		flags: (count) => `${count} red ${count === 1 ? "flag" : "flags"}`
	},
	nl: {
		file: (format) => `Het bestand klopt (formaat ${format}) en is gelezen door de code van het dashboard`,
		readable: (lines) => `Code om te lezen: ${lines} ${lines === 1 ? "regel" : "regels"}, geen ingepakte of verborgen code gezien`,
		noFlags: "Geen rode vlaggen gezien: de code noemt geen fetch, WebSocket, tweede vak, verbinding of wachtwoordveld",
		calm: "In tien seconden op het voorbeeldhuis, zonder netwerk: geen tweede vak en geen verbinding gezien",
		frame: "In de proef: een tweede vak",
		left: "In de proef: opende een andere pagina",
		tried: (list) => `In de proef: probeerde verbinding te maken (${list})`,
		pictures: "Geen plaatsgegevens gezien in de plaatjes in het bestand",
		know: (text) => `Om te weten: ${text}`,
		address: "een adres",
		flags: (count) => `${count} rode ${count === 1 ? "vlag" : "vlaggen"}`
	}
};
var TRIED_NAMES = {
	fetch: "fetch",
	xhr: "XMLHttpRequest",
	socket: "WebSocket",
	events: "EventSource",
	peer: "RTCPeerConnection",
	beacon: "sendBeacon"
};
var HIDES = /* @__PURE__ */ new Set([
	"hidden",
	"encoded",
	"long-line",
	"eval",
	"function"
]);
function foundLines({ format, lines, flags, pictures, trial }, t) {
	const words = WORDS[t.language];
	const wrong = (text) => ({
		text,
		bad: true
	});
	const has = (one) => flags.some(({ flag }) => one(flag));
	const seen = [
		...trial.frames > 0 ? [words.frame] : [],
		...trial.left ? [words.left] : [],
		...trial.tried.length > 0 ? [words.tried(trial.tried.map((kind) => kind === "request" ? words.address : TRIED_NAMES[kind]).join(", "))] : []
	];
	return [
		{ text: words.file(format) },
		...has((flag) => HIDES.has(flag)) ? [] : [{ text: words.readable(lines) }],
		...flags.length > 0 ? [...new Set(flags.map((flag) => flagText(flag, t)))].map(wrong) : [{ text: words.noFlags }],
		...seen.length > 0 ? seen.map(wrong) : [{ text: words.calm }],
		...pictures.found > 0 && !has((flag) => flag === "photo-data") ? [{ text: words.pictures }] : []
	];
}
function widgetEntry(folder, widget, check) {
	const may = inBoth((t) => describePermissions(widget, t));
	return {
		folder,
		name: nameOf(widget),
		maker: check.maker,
		about: aboutOf(widget, check),
		sorts: sortsOf(widget),
		sortBadges: inBoth((t) => sortBadges(widget, t)),
		badges: inBoth(({ language }) => may[language].badges),
		wants: inBoth(({ language }) => may[language].wants.map(({ text, help, marked }) => ({
			text,
			help,
			...marked ? { marked } : {}
		}))),
		never: inBoth(({ language }) => may[language].never),
		found: inBoth((t) => foundLines(check, t)),
		know: inBoth((t) => check.notes.map((note) => noteText(note, t))),
		storage: permissionsOf(widget).has("storage"),
		version: versionText(check.widgetVersion),
		minimumApp: widgetMinimumApp(widget),
		kB: Math.max(1, Math.round(check.size / 1e3)),
		added: check.added,
		code: toWidgetCode(widget)
	};
}
var pairs = ({ en: one, nl: other }) => one.map((line, index) => ({
	en: line,
	nl: other[index]
}));
var ended = (text) => /[.!?]$/.test(text) ? text : `${text}.`;
var listed = (lines) => lines.map((line) => `- ${both({
	en: ended(line.en),
	nl: ended(line.nl)
})}`);
function block(kind, code) {
	const longest = [...code.matchAll(/`+/g)].reduce((most, [row]) => Math.max(most, row.length), 0);
	const edge = "`".repeat(Math.max(3, longest + 1));
	return [
		`${edge}${kind}`,
		showHidden(code).replace(/\n$/, ""),
		edge
	];
}
var badLines = (check) => pairs(inBoth((t) => foundLines(check, t).filter(({ bad }) => bad).map(({ text }) => text)));
var redFlagCount = (check) => badLines(check).length;
var flagCount = (count) => both({
	en: WORDS.en.flags(count),
	nl: WORDS.nl.flags(count)
});
function widgetPage(widget, check) {
	const { maker, sentence, added, changed } = check;
	const [name, about, bad] = [
		both(nameOf(widget)),
		aboutOf(widget, check),
		badLines(check)
	];
	const { wants, never, know, version, kB, minimumApp } = widgetEntry(widget.id, widget, check);
	const { en: read, nl: gelezen } = inBoth((t) => foundLines(check, t).filter((line) => !line.bad).map(({ text }) => text));
	const wish = ({ text, help, marked }) => {
		const said = `${ended(text)} ${help}`.trim();
		return marked ? `**${said}**` : said;
	};
	return [
		`# ${name}`,
		"",
		`**Made by / Gemaakt door** [${maker}](https://github.com/${maker}) · **Version / Versie** ${version} · **Needs / Nodig** Expressive Home ${minimumApp} or newer / of nieuwer · **Added / Toegevoegd** ${added}${changed === void 0 ? "" : ` · **Changed / Bijgewerkt** ${changed}`} · ${kB} kB · [MIT](../LICENSE)`,
		"",
		pairs(inBoth((t) => sortBadges(widget, t))).map(both).join(" · "),
		"",
		...[.../* @__PURE__ */ new Set([
			sentence,
			about.en,
			about.nl
		])].flatMap((line) => [`> ${line}`, ""]),
		...bad.length > 0 ? [
			`## ${flagCount(bad.length)}`,
			"",
			...bad.map((line) => `- ${both(line)}`),
			""
		] : [],
		...[
			"light",
			"dark",
			"phone"
		].map((picture) => `![${name}, ${picture === "phone" ? "on a phone" : picture}](${picture}.png)`),
		"",
		"## What this widget wants / Wat deze widget wil",
		"",
		...pairs(wants).map((line) => `- ${both({
			en: wish(line.en),
			nl: wish(line.nl)
		})}`),
		"",
		`**${both(inBoth((t) => t("ownWidgets.wants.no")))}**`,
		"",
		...listed(pairs(never)),
		"",
		"## What the check found / Wat de controle vond",
		"",
		...listed(pairs({
			en: read,
			nl: gelezen
		})),
		...listed(pairs(know).map((line) => {
			const small = (text) => text.charAt(0).toLowerCase() + text.slice(1);
			return {
				en: WORDS.en.know(small(line.en)),
				nl: WORDS.nl.know(small(line.nl))
			};
		})),
		"",
		"## Code",
		"",
		"Copy the code. In Expressive Home, open Add a widget, and paste it. / Kopieer de code. Open in Expressive Home Widget toevoegen, en plak hem.",
		"",
		...block("text", toWidgetCode(widget)),
		"",
		"Or download [widget.json](widget.json) and choose it there as a file. / Of download [widget.json](widget.json) en kies het daar als bestand.",
		"",
		...[
			["HTML", widget.html],
			["CSS", widget.css],
			["JS", widget.js]
		].flatMap(([title, code]) => code.trim() === "" ? [] : [
			`## ${title}`,
			"",
			...block(title.toLowerCase(), code),
			""
		])
	].join("\n");
}
var MOST_IN_ANSWER = 20;
function newIn(widget, was) {
	return pairs(inBoth((t) => {
		const before = new Set(describePermissions(was, t).wants.map(({ id, text }) => `${id} ${text}`));
		return describePermissions(widget, t).wants.filter(({ id, text }) => id !== "nothing" && !before.has(`${id} ${text}`)).map(({ badge }) => badge);
	}));
}
function replaces(widget, before) {
	const version = versionText(before.version);
	if (before.widget === null) return `Replaces ${version}; what that one may do cannot be read. / Vervangt ${version}; wat die mag is niet te lezen.`;
	const added = newIn(widget, before.widget);
	if (added.length === 0) return `Replaces ${version}, and may do nothing more. / Vervangt ${version}, en mag niet meer dan die.`;
	return `**Replaces ${version}. New: ${added.map(({ en }) => en).join(", ")}. / Vervangt ${version}. Nieuw: ${added.map(({ nl }) => nl).join(", ")}.**`;
}
function widgetTitle({ widget, check, before }) {
	const flags = redFlagCount(check);
	const about = [...before ? [`replaces ${versionText(before.version)}`, ...before.widget === null || newIn(widget, before.widget).length > 0 ? ["other permissions"] : []] : [], ...flags > 0 ? [WORDS.en.flags(flags)] : []];
	return `Widget from #${check.issue}: ${widget.id} ${versionText(check.widgetVersion)}${about.length === 0 ? "" : ` (${about.join(", ")})`}`;
}
function otherNames(widget) {
	const same = (text) => text.normalize("NFC").replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim();
	const shown = nameOf(widget);
	const names = ["en", "nl"].flatMap((language) => {
		const own = widgetText(widget.name, language);
		return same(own) === shown[language] ? [] : [own];
	});
	return [...new Set(names)].map((name) => `\`${showHidden(name.replaceAll("`", "'").replace(/\s+/g, " "))}\``);
}
function widgetComment(result) {
	if (!result.ok) return [
		"**The widget was not taken in.** / **De widget is niet aangenomen.**",
		"",
		result.message,
		"",
		"Edit the form to try again. / Wijzig het formulier om het opnieuw te proberen.",
		""
	].join("\n");
	const { widget, check, before } = result;
	const bad = badLines(check);
	const names = otherNames(widget);
	const may = pairs(inBoth((t) => describePermissions(widget, t).badges)).map(({ en: one, nl: other }) => {
		const said = both({
			en: one.text,
			nl: other.text
		});
		return one.marked ? `**${said}**` : said;
	});
	const more = bad.length - MOST_IN_ANSWER;
	return [
		`**Checked: ${both(nameOf(widget))} ${versionText(check.widgetVersion)}** · Expressive Home ${widgetMinimumApp(widget)}`,
		"",
		`**May / Mag:** ${may.join(" · ")}`,
		"",
		...before ? [replaces(widget, before), ""] : [],
		...names.length > 0 ? [`The dashboard shows another name: / Het dashboard toont een andere naam: ${names.join(", ")}`, ""] : [],
		...bad.length > 0 ? [
			`**${flagCount(bad.length)}**`,
			"",
			...bad.slice(0, MOST_IN_ANSWER).map((line) => `- ${both(line)}`)
		] : [ended(both({
			en: ended(WORDS.en.noFlags),
			nl: WORDS.nl.noFlags
		}))],
		...more > 0 ? [`- ${more} more, on its page. / Nog ${more}, op zijn bladzijde.`] : [],
		"",
		`All that was found and the pictures / Alles wat er gevonden is en de plaatjes: \`widgets/${widget.id}/\`. See the pull request. / Zie het pull request.`,
		"",
		"The owner looks at it. Only after a yes is it in the gallery. / De eigenaar kijkt ernaar; pas na een ja staat hij in de galerij.",
		""
	].join("\n");
}
var newestFirst = ({ check: one }, { check: other }) => other.added.localeCompare(one.added) || other.issue - one.issue;
var widgetLabels = ({ widget }, language) => ({
	name: nameOf(widget)[language],
	labels: sortBadges(widget, SAY[language]),
	minimumApp: widgetMinimumApp(widget)
});
// theme-gallery-src/check.ts
var CHECK_VERSION = "1.9.0";
var REPORT_SEED = rustigExpressive.color.defaultSeed;
var CHECK_SEEDS = Object.freeze([.../* @__PURE__ */ new Set([REPORT_SEED, ...rustigExpressive.color.presets.map((preset) => preset.seed)])]);
var NAME_LENGTH = 40;
var DESCRIPTION_LENGTH = 300;
var GALLERY_URL = "https://github.com/DIMENTS/expressive-home-themes";
var GALLERY_SITE_URL = "https://diments.github.io/expressive-home-themes/";
var APP_URL = "https://github.com/DIMENTS/expressive-home";
var GALLERY_CSS_VERSION = 2;
var FORM_URL = `${GALLERY_URL}/issues/new?template=theme.yml`;
var WIDGET_FORM_URL = `${GALLERY_URL}/issues/new?template=widget.yml`;
var FIELDS = {
	name: "Theme name",
	code: "Share code",
	description: "Short description",
	license: "License"
};
function parseIssueBody(body) {
	const answer = answersIn(body);
	return {
		name: answer(FIELDS.name),
		code: answer(FIELDS.code),
		description: answer(FIELDS.description),
		license: isTicked(answer(FIELDS.license))
	};
}
function folderName(name, issue) {
	return `${name.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "") || "theme"}-${issue}`;
}
var PICTURE_REASONS = Object.freeze(["no-pictures", "drawn-alarm"]);
var REASONS = Object.freeze({
	"missing-name": {
		en: "The theme needs a name, in letters or digits.",
		nl: "Het thema heeft een naam nodig, in letters of cijfers."
	},
	"missing-code": {
		en: "There is no share code in the form. In Expressive Home, open Theme, choose your theme and copy its code.",
		nl: "Er staat geen deelcode in het formulier. Open in Expressive Home Thema, kies je thema en kopieer de code."
	},
	"no-license": {
		en: "The box for the license is not ticked. Themes in the gallery are shared under CC BY 4.0.",
		nl: "Het vakje voor de licentie is niet aangevinkt. Thema’s in de galerij worden gedeeld onder CC BY 4.0."
	},
	"damaged": {
		en: "This code is incomplete or changed. Copy it again from Expressive Home.",
		nl: "Deze code is onvolledig of veranderd. Kopieer hem opnieuw uit Expressive Home."
	},
	"not-a-theme": {
		en: "This is not a share code of a theme.",
		nl: "Dit is geen deelcode van een thema."
	},
	"too-new": {
		en: "This theme was made with a newer version of Expressive Home than the gallery knows. It can be sent in again once the gallery has caught up.",
		nl: "Dit thema is gemaakt met een nieuwere versie van Expressive Home dan de galerij kent. Het kan opnieuw worden ingestuurd zodra de galerij is bijgewerkt."
	},
	"too-big": {
		en: `This theme is too large for the gallery: a share code may have ${GALLERY_CODE_LIMIT.toLocaleString("en-GB")} characters at most.`,
		nl: `Dit thema is te groot voor de galerij: een deelcode mag hooguit ${GALLERY_CODE_LIMIT.toLocaleString("nl-NL")} tekens hebben.`
	},
	"bad-template": {
		en: "A template of this theme has a mistake in it, or a kind of tile is drawn with something that did not come along, such as a widget. Open the template in Expressive Home, put it right and copy the code again.",
		nl: "Een sjabloon van dit thema heeft een fout, of een soort tegel wordt getekend met iets dat niet meekwam, zoals een widget. Open het sjabloon in Expressive Home, herstel het en kopieer de code opnieuw."
	},
	"has-files": {
		en: "Photos and fonts of your own cannot be in the gallery; share the pack as a file instead. Colours, own CSS, templates and icons can: take the photos and the fonts out of the theme and its templates, and copy the code again.",
		nl: "Foto’s en eigen lettertypen kunnen niet in de galerij; deel het pakket als bestand. Kleuren, eigen CSS, sjablonen en iconen kunnen wel: haal de foto’s en de letters uit het thema en zijn sjablonen, en kopieer de code opnieuw."
	},
	"fakes-alarm": {
		en: "With this theme, ordinary tiles look like an alarm, so a real alarm no longer stands out. Colours that follow the home count at every moment, so also at night. Choose another background for tiles.",
		nl: "Met dit thema lijken gewone tegels op een alarm, zodat een echt alarm niet meer opvalt. Kleuren die het huis volgen tellen op elk moment mee, dus ook ’s nachts. Kies een andere achtergrond voor tegels."
	},
	...SENDER_REASONS,
	"no-pictures": {
		en: "The previews could not be made: the page did not finish within two minutes, or the check stopped.",
		nl: "De voorbeelden konden niet worden gemaakt: de pagina was niet binnen twee minuten klaar, of de controle stopte."
	},
	"drawn-alarm": {
		en: "On the previews, or on a screen of another size, ordinary tiles look like an alarm, so a real alarm no longer stands out: in light, in dark, while something moves, or once everything is allowed. Choose another background for tiles and their icons, or for what can be seen through them.",
		nl: "Op de voorbeelden, of op een scherm van een andere maat, lijken gewone tegels op een alarm, zodat een echt alarm niet meer opvalt: in licht, in donker, terwijl er iets beweegt, of als alles is toegestaan. Kies een andere achtergrond voor tegels en hun iconen, of voor wat erdoorheen te zien is."
	}
});
var needsAllowed = ({ css, templates, icons, live }) => (css?.notYet.length ?? 0) + templates.length + icons + live > 0;
var refuse = (reason) => ({
	ok: false,
	reason,
	message: REASONS[reason]
});
var tokensOf = (file, seed, mode) => computeLook(styleOf(file), {
	seed: shownSeed(file, seed) ?? seed,
	mode,
	density: "comfortable"
}, false);
var waysOf = (file) => [...new Set(CHECK_SEEDS.map((seed) => shownSeed(file, seed) ?? seed))].flatMap((seed) => ["light", "dark"].map((mode) => ({
	seed,
	mode
})));
var looksOf = (file) => waysOf(file).map(({ seed, mode }) => tokensOf(file, seed, mode));
function fakesAlarm(file, pictures, looks = looksOf(file)) {
	const text = file.css?.text ?? "";
	return text.trim() !== "" && looks.some((tokens) => cssFakesAlarm(text, tokens, file.css?.version, pictures));
}
var OF_APP = {
	"tpl-start-dimmer": "Round dimmer / Ronde dimmer",
	"tpl-start-chart": "Large number with chart / Groot getal met grafiek",
	"tpl-start-ring": "Ring",
	"tpl-start-chips": "Values as chips / Waarden als chips",
	"tpl-start-photo": "Photo with bar / Foto met balk",
	"tpl-start-plain": "Clean / Strak"
};
var startersOf = ({ templates }) => [...new Set(Object.values(templates?.kinds ?? {}))].filter((use) => use !== false && isStarterId(use));
var hasTemplates = (pack) => (pack.templates?.items.length ?? 0) + startersOf(pack).length > 0;
function textOf(bytes) {
	try {
		return new TextDecoder("utf-8", {
			fatal: true,
			ignoreBOM: true
		}).decode(bytes);
	} catch {
		return null;
	}
}
function picturesOf({ bytes }) {
	const known = /* @__PURE__ */ new Map();
	return (name) => {
		const text = known.has(name) || !bytes.has(name) ? null : textOf(bytes.get(name));
		if (text !== null) {
			const { colours, average } = writtenColours(text);
			known.set(name, [...colours, average]);
		}
		return known.get(name) ?? [];
	};
}
var TEMPLATE_GONE = /^templates(?:\.(?:items|kinds)(?:\.[^.]+)?)?$/;
function withoutGone(pack) {
	const files = pack.files.filter(({ name, kind }) => kind !== "icon" || pack.bytes.has(name));
	const isGone = (name) => !files.some((file) => file.name === name);
	return {
		pack: {
			...pack,
			theme: withoutAssets(pack.theme, isGone),
			files
		},
		gone: [...pack.files.map(({ name }) => name), ...themeAssets(pack.theme)].filter(isGone)
	};
}
var readPack = (pack) => ({
	pack,
	templates: (pack.templates?.items ?? []).map(({ id, text }) => ({
		id,
		template: readTemplate(text).template
	})),
	pictures: picturesOf(pack)
});
var checkedCss = (id, template, looks, pictures) => templateCss(template.css, partsOf(template), {
	list: "wide",
	prefix: id,
	looks,
	pictures
});
function partsFakeAlarm({ pack: { theme }, templates, pictures }, looks) {
	const isRed = (name) => {
		const own = pictures(name);
		return [...looks, ...ALARMS$1].some((tokens) => looksLikeAlarm({
			colours: [...own],
			average: own.at(-1)
		}, tokens));
	};
	return [...Object.values(picksOf(theme).iconFiles).flatMap(({ file, colours }) => colours ? assetsIn(file) : []), ...templates.flatMap(({ template }) => (template?.faces ?? []).flatMap(({ blocks }) => picturesIn$1(blocks)))].some(isRed) || templates.some(({ id, template }) => template !== null && checkedCss(id, template, looks, pictures).problems.some(({ kind }) => kind === "alarm"));
}
function refusalOf(read) {
	const { pack: { theme, files, bytes }, templates, pictures } = read;
	if (theme.css && theme.css.version > GALLERY_CSS_VERSION) return "too-new";
	if (startersOf(read.pack).some((id) => !Object.hasOwn(OF_APP, id))) return "too-new";
	if (files.some(({ kind }) => kind !== "icon")) return "has-files";
	if (templates.some(({ template }) => template === null)) return "bad-template";
	if (files.map(({ name }) => textOf(bytes.get(name) ?? /* @__PURE__ */ new Uint8Array())).some((text) => text === null || cleanSvg(text) !== text)) return "damaged";
	const fakes = (looks) => fakesAlarm(theme, pictures, looks) || partsFakeAlarm(read, looks);
	if (fakes(looksOf(theme))) return "fakes-alarm";
	const live = [theme.css?.text, ...templates.map(({ template }) => template?.css)].some((css) => (css ?? "").trim() !== "") && read.pack.live ? waysOf(theme).flatMap(({ seed, mode }) => liveLooks(styleOf(theme), {
		seed,
		mode,
		density: "comfortable"
	}, read.pack.live)) : [];
	if (!fakes(live.map(({ asked }) => asked))) return null;
	return live.some(({ asked, shown }) => {
		const tokens = fakes([asked]) ? shown() : null;
		return tokens !== null && fakes([tokens]);
	}) ? "fakes-alarm" : null;
}
function readStored(stored) {
	const parsed = parsePack(stored);
	if (!parsed.ok) throw new Error(`No theme: ${parsed.reason}`);
	return readPack(parsed.pack);
}
function workingCss({ css }) {
	if ((css?.text ?? "").trim() === "") return "";
	const { dashboard, effects, plain } = sanitizeCss(css.text, {
		list: "wide",
		keyframes: "k",
		version: css.version,
		assets: NAMED_ASSETS
	});
	return [
		dashboard,
		effects.dashboard,
		plain.dashboard
	].join("");
}
function askedOf(stored, yes = false) {
	const { pack, templates, pictures } = readStored(stored);
	const along = yes && (hasTemplates(pack) || pack.bytes.size > 0 || pack.live !== void 0);
	if ((pack.theme.css?.text ?? "").trim() === "" && !along) return null;
	const written = [workingCss(pack.theme), ...along ? templates.map(({ id, template }) => template ? checkedCss(id, template, [], pictures).css : "") : []].join("");
	const questions = [...written.matchAll(/@media ([^{]*)\{/g)].map(([, own]) => own).join();
	const edges = (side) => {
		const found = [...questions.matchAll(new RegExp(`\\((min-|max-|)${side}:([+\\d.e-]+?)(${Object.keys(LENGTH_UNITS).join("|")})\\)`, "g"))].flatMap(([, which, size, unit]) => {
			const px = Number(size) * LENGTH_UNITS[unit];
			return [...which === "max-" ? [] : [Math.ceil(px)], ...which === "min-" ? [] : [Math.floor(px) + 1]];
		});
		return [...new Set(found)].sort((one, other) => one - other);
	};
	return {
		widths: edges("width"),
		heights: edges("height"),
		turned: questions.includes("orientation"),
		touched: /hover|pointer/.test(questions),
		scheme: questions.includes("prefers-color-scheme"),
		contrast: questions.includes("prefers-contrast"),
		box: written.includes("@container "),
		moves: written.includes("@keyframes ")
	};
}
function templatesAlone(stored) {
	const { pack: { theme: { css: _css, values: _values, ...theme }, templates } } = readStored(stored);
	const items = templates?.items.map(({ id, text }) => {
		return {
			id,
			text: (readTemplate(text).markup.root?.children ?? []).filter((node) => node.type === "tag" && node.tag === "css").reduceRight((left, { at }) => left.slice(0, at.from) + left.slice(at.to), text)
		};
	});
	return writtenPack({
		theme,
		...templates ? { templates: {
			...templates,
			items
		} } : {},
		files: [],
		bytes: /* @__PURE__ */ new Map()
	}, "none");
}
var followsLamp = (stored) => liveSlots(readStored(stored).pack.live).some(({ for: what }) => what === "lamp");
var alarmWords = (stored) => [...new Set((readStored(stored).pack.templates?.items ?? []).flatMap(({ text }) => fixedTexts(readTemplate(text))).flatMap(stateWordsIn).flatMap(({ word, what }) => what === "alarm" ? [word] : []))];
function alarmColours(file, mode) {
	const tokens = tokensOf(file, REPORT_SEED, mode);
	const [tile, icon] = ["--tile-alert-bg", "--tile-icon-alert-bg"].map((name) => (coloursOf(tokens[name] ?? "", tokens) ?? []).map(({ r, g, b }) => ({
		r,
		g,
		b
	})));
	return {
		tile,
		icon
	};
}
function reportOf({ pack, templates, pictures }, dropped) {
	const { theme: file } = pack;
	const looks = {
		light: tokensOf(file, REPORT_SEED, "light"),
		dark: tokensOf(file, REPORT_SEED, "dark")
	};
	const drawn = templates.flatMap(({ id, template }) => template === null ? [] : [{
		template,
		css: checkedCss(id, template, [looks.light, looks.dark], pictures).css
	}]);
	const hard = drawn.map(({ template, css }) => new Set(hardToRead$1(template, css, looks)?.map(({ what }) => what)).size);
	const starters = startersOf(pack);
	const text = file.css?.text ?? "";
	const lines = text.trim() === "" ? null : cssLines(text, file.css?.version);
	return {
		values: valueCount(file),
		dropped,
		poor: poorPlaces(file, shownSeed(file, REPORT_SEED) ?? REPORT_SEED) + hard.reduce((all, places) => all + places, 0),
		unmeasured: drawn.filter(({ template, css }) => cannotMeasure(template, css)).length,
		dangerClear: dangerClear(file, shownSeed(file, REPORT_SEED) ?? REPORT_SEED),
		css: lines === null ? null : {
			lines: text.split("\n").length,
			never: [...lines.never].sort((a, b) => a - b),
			notYet: [...lines.notYet].sort((a, b) => a - b)
		},
		minimumApp: packApp(pack),
		templates: [...drawn.map(({ template: { name, kinds } }) => ({
			name: cleanText(name, 40),
			for: [...kinds]
		})), ...starters.map((id) => ({
			name: OF_APP[id] ?? "",
			for: [...STARTERS.find((starter) => starter.id === id)?.kinds ?? []]
		}))],
		icons: pack.files.length,
		live: liveCount(pack.live)
	};
}
function checkSubmission({ body, maker, issue, id }) {
	if (!isGitHubNumber(issue)) return refuse("bad-issue");
	if (!GITHUB_NAME.test(maker)) return refuse("bad-maker");
	const fields = parseIssueBody(body);
	const name = cleanText(fields.name, 40);
	if (!saysSomething(name)) return refuse("missing-name");
	const code = fields.code.replace(/\s+/g, "");
	if (code === "") return refuse("missing-code");
	if (!fields.license) return refuse("no-license");
	if (code.length > 6e4) return refuse("too-big");
	const parsed = fromPackCode(code);
	if (!parsed.ok) return refuse(parsed.reason);
	if (parsed.dropped.some((what) => TEMPLATE_GONE.test(what))) return refuse("bad-template");
	const { pack: kept, gone } = withoutGone(parsed.pack);
	const pack = {
		...kept,
		theme: written$5({
			...kept.theme,
			id: id !== void 0 && isOwnThemeId(id) ? id : newThemeId(),
			name,
			maker,
			app: CHECK_VERSION
		})
	};
	const read = readPack(pack);
	const refusal = refusalOf(read);
	if (refusal !== null) return refuse(refusal);
	const shared = toPackCode(pack);
	if (shared.length > 6e4) return refuse("too-big");
	const dropped = /* @__PURE__ */ new Set([...parsed.dropped, ...gone.map((file) => `embedded.${file}`)]);
	return {
		ok: true,
		folder: folderName(name, issue),
		pack,
		code: shared,
		description: cleanText(fields.description, 300),
		report: reportOf(read, dropped.size)
	};
}
var codeOf = (stored) => toPackCode(readStored(stored).pack);
var themeJson = (pack) => packText(pack);
var KIND_NAMES = Object.freeze({
	light: {
		en: "Light",
		nl: "Lamp"
	},
	switch: {
		en: "Switch",
		nl: "Schakelaar"
	},
	sensor: {
		en: "Sensor",
		nl: "Sensor"
	},
	multi: {
		en: "Several values",
		nl: "Meer waarden"
	},
	tank: {
		en: "Tank",
		nl: "Tank"
	},
	button: {
		en: "Button",
		nl: "Knop"
	},
	generic: {
		en: "Single value",
		nl: "Losse waarde"
	},
	flow: {
		en: "Flow button",
		nl: "Flowknop"
	},
	climate: {
		en: "Climate",
		nl: "Klimaat"
	},
	cover: {
		en: "Blind",
		nl: "Zonwering"
	},
	media: {
		en: "Music and TV",
		nl: "Muziek en tv"
	},
	guard: {
		en: "Lock, garage door or alarm",
		nl: "Slot, garagedeur of alarm"
	},
	fan: {
		en: "Fan",
		nl: "Ventilator"
	},
	vacuum: {
		en: "Robot vacuum",
		nl: "Robotstofzuiger"
	},
	appliance: {
		en: "Appliance",
		nl: "Huishoudelijk apparaat"
	},
	charger: {
		en: "Charger",
		nl: "Laadpaal"
	},
	car: {
		en: "Car",
		nl: "Auto"
	},
	mower: {
		en: "Robot mower",
		nl: "Robotmaaier"
	},
	fridge: {
		en: "Fridge",
		nl: "Koelkast"
	},
	cooking: {
		en: "Cooking",
		nl: "Koken"
	},
	humidity: {
		en: "Humidity",
		nl: "Vochtigheid"
	}
});
function forKinds(kinds, lang) {
	if (kinds.includes("any")) return lang === "en" ? "for every kind" : "voor alle soorten";
	const names = kinds.map((kind) => KIND_NAMES[kind][lang]);
	return `${lang === "en" ? "for" : "voor"} ${new Intl.ListFormat(lang === "en" ? "en-GB" : "nl", { type: "conjunction" }).format(names)}`;
}
function reading({ poor, unmeasured }) {
	const all = poor + unmeasured === 0 ? ["- Easy to read everywhere. / Overal goed leesbaar."] : [];
	if (poor > 0) all.push(`- Hard to read in ${poor} places. / Op ${poor} plekken slecht leesbaar.`);
	if (unmeasured > 0) all.push(`- How well ${unmeasured} ${unmeasured === 1 ? "template reads" : "templates read"} cannot be measured. / Van ${unmeasured} ${unmeasured === 1 ? "sjabloon is niet te meten hoe goed het leest" : "sjablonen is niet te meten hoe goed ze lezen"}.`);
	return all;
}
function broughtAlong({ templates, icons, live }) {
	const all = templates.map(({ name, for: kinds }) => {
		const named = name === "" ? "" : ` “${name}”:`;
		return `- Template${named} ${forKinds(kinds, "en")}. / Sjabloon${named} ${forKinds(kinds, "nl")}.`;
	});
	if (icons > 0) all.push(`- ${icons} ${icons === 1 ? "icon" : "icons"} of its own. / ${icons} ${icons === 1 ? "eigen icoon" : "eigen iconen"}.`);
	if (live > 0) all.push(`- ${live} ${live === 1 ? "colour follows" : "colours follow"} the home. / ${live} ${live === 1 ? "kleur volgt" : "kleuren volgen"} het huis.`);
	return all;
}
function findings(report) {
	const lines = [`- ${report.values} values of its own; ${report.dropped} left out. / ${report.values} eigen waarden; ${report.dropped} weggelaten.`, ...reading(report)];
	if (!report.dangerClear) lines.push("- An alarm stands out less than in Rustig. / Een alarm valt minder op dan in Rustig.");
	if (report.css) {
		lines.push(`- Own CSS: ${report.css.lines} ${report.css.lines === 1 ? "line" : "lines"}. / Eigen CSS: ${report.css.lines} ${report.css.lines === 1 ? "regel" : "regels"}.`);
		const { notYet, never } = report.css;
		const en = (list) => list.length === 1 ? `Line ${list[0]}` : `Lines ${list.join(", ")}`;
		const nl = (list) => list.length === 1 ? `Regel ${list[0]}` : `Regels ${list.join(", ")}`;
		if (notYet.length > 0) lines.push(`  - ${en(notYet)} ${notYet.length === 1 ? "works" : "work"} only once someone allows everything on their device. / ${nl(notYet)} ${notYet.length === 1 ? "werkt" : "werken"} pas na Alles toestaan op het eigen apparaat.`);
		if (never.length > 0) lines.push(`  - ${en(never)} ${never.length === 1 ? "never works" : "never work"}. / ${nl(never)} ${never.length === 1 ? "werkt" : "werken"} nooit.`);
	}
	lines.push(...broughtAlong(report));
	return lines;
}
var needs = (report) => `Expressive Home ${report.minimumApp}`;
function themePage(entry) {
	const { pack: { theme: file }, report } = entry;
	return [
		`# ${file.name}`,
		"",
		`![${file.name}, light](light.png) ![${file.name}, dark](dark.png)`,
		"",
		`**Made by / Gemaakt door** [${file.maker}](https://github.com/${file.maker}) · **Needs / Nodig** ${needs(report)} or newer / of nieuwer · **Added / Toegevoegd** ${entry.date}`,
		"",
		...entry.description ? [`> ${entry.description}`, ""] : [],
		"## Share code / Deelcode",
		"",
		"Copy the code. In Expressive Home, open Theme → Theme from someone else, and paste it. / Kopieer de code. Open in Expressive Home Thema → Thema van een ander, en plak hem.",
		"",
		"```text",
		entry.code,
		"```",
		"",
		"Or download [theme.json](theme.json) and choose it there as a file. / Of download [theme.json](theme.json) en kies het daar als bestand.",
		"",
		"## What the check found / Wat de controle vond",
		"",
		...findings(report),
		...entry.allowed ? [
			"",
			"Once allowed / Na toestaan:",
			"",
			`![${file.name}, once allowed](allowed.png)`
		] : [],
		""
	].join("\n");
}
function commentText(result) {
	if (!result.ok) return [
		"**The theme was not taken in.** / **Het thema is niet aangenomen.**",
		"",
		result.message.en,
		"",
		result.message.nl,
		"",
		"Edit the form to try again. / Wijzig het formulier om het opnieuw te proberen.",
		""
	].join("\n");
	return [
		`**Checked: ${result.pack.theme.name}** · ${needs(result.report)}`,
		"",
		...findings(result.report),
		"",
		`Previews / Voorbeelden: \`themes/${result.folder}/light.png\`, \`dark.png\`${result.allowed ? ", `allowed.png` (once allowed / na toestaan)" : ""}. See the pull request. / Zie het pull request.`,
		"",
		"Ready; the owner of the gallery decides. / Klaar; de eigenaar van de galerij beslist.",
		""
	].join("\n");
}
var numberOf = (folder) => Number(/-(\d+)$/.exec(folder)?.[1] ?? 0);
var FRONT = {
	en: {
		other: "[Nederlands](README.nl.md)",
		title: "Expressive Home themes",
		lead: [
			`Browse visually on the [theme gallery website](${GALLERY_SITE_URL}).`,
			"",
			`Themes for [Expressive Home](${APP_URL}), the dashboard for Homey Pro, made by people who use it. Every theme here was checked with the app’s own code before it was added.`,
			"",
			"**To use one:** open the theme, copy its share code, and in Expressive Home open Theme → Theme from someone else and paste it. What comes along from someone else, such as templates, icons and own CSS, only works in full once you allow it.",
			"",
			`**To share yours:** [send it in with the form](${FORM_URL}). Templates for tiles, own CSS, icons and colours that follow the home can come along. Photos and fonts of your own cannot: share such a theme as a file. A check looks the theme over and makes the previews; the owner of the gallery decides.`
		],
		heading: "Themes",
		none: "There are no themes yet.",
		by: "by",
		css: "own CSS",
		templates: "with templates",
		needs: "needs",
		license: "The themes are shared under [CC BY 4.0](LICENSE): use and change them, and name the maker.",
		widgets: {
			lead: `Widgets run in a sealed frame of their own; the page of each says what it wants and what the check found. **To use one:** open the widget, copy its code, and in Expressive Home open Add a widget and paste it. **To share yours:** [send it in with the form](${WIDGET_FORM_URL}).`,
			license: "The widgets are shared under the [MIT licence](widgets/LICENSE)."
		}
	},
	nl: {
		other: "[English](README.md)",
		title: "Thema’s voor Expressive Home",
		lead: [
			`Rustig rondkijken en kopiëren kan op de [website van de themagalerij](${GALLERY_SITE_URL}).`,
			"",
			`Thema’s voor [Expressive Home](${APP_URL}), het dashboard voor Homey Pro, gemaakt door wie het gebruikt. Elk thema hier is nagekeken met de code van het appje zelf voordat het werd toegevoegd.`,
			"",
			"**Gebruiken:** open het thema, kopieer de deelcode, en open in Expressive Home Thema → Thema van een ander en plak hem. Wat er van een ander meekomt, zoals sjablonen, iconen en eigen CSS, werkt pas helemaal als je het toestaat.",
			"",
			`**Zelf delen:** [stuur het in met het formulier](${FORM_URL}). Sjablonen voor tegels, eigen CSS, iconen en kleuren die het huis volgen kunnen mee. Eigen foto’s en lettertypen niet: deel zo’n thema als bestand. Een controle kijkt het thema na en maakt de voorbeelden; de eigenaar van de galerij beslist.`
		],
		heading: "Thema’s",
		none: "Er zijn nog geen thema’s.",
		by: "door",
		css: "eigen CSS",
		templates: "met sjablonen",
		needs: "nodig",
		license: "De thema’s worden gedeeld onder [CC BY 4.0](LICENSE): gebruik en verander ze, en noem de maker.",
		widgets: {
			lead: `Widgets draaien in een eigen afgeschermd vak; op de bladzijde van elke widget staat wat hij wil en wat de controle vond. **Gebruiken:** open de widget, kopieer de code, en open in Expressive Home Widget toevoegen en plak hem. **Zelf delen:** [stuur hem in met het formulier](${WIDGET_FORM_URL}).`,
			license: "De widgets worden gedeeld onder de [MIT-licentie](widgets/LICENSE)."
		}
	}
};
var COLUMNS = 3;
function grid(cells) {
	const rows = Array.from({ length: Math.ceil(cells.length / COLUMNS) }, (_, row) => Array.from({ length: COLUMNS }, (_, column) => cells[row * COLUMNS + column] ?? " "));
	return [
		`|${" |".repeat(COLUMNS)}`,
		`|${":-:|".repeat(COLUMNS)}`,
		...rows.map((row) => `| ${row.join(" | ")} |`)
	];
}
function frontPage(themes, lang, widgets = []) {
	const words = FRONT[lang];
	const sorted = [...themes].sort((a, b) => numberOf(b.folder) - numberOf(a.folder) || a.pack.theme.name.localeCompare(b.pack.theme.name));
	const cell = (place, name, maker, labels, needed) => `[![${name}](${place}/light.png)](${place}/)<br>**[${name}](${place}/)**<br>${words.by} ${maker}${labels.map((label) => ` · ${label}`).join("")} · ${words.needs} ${needed}`;
	const themeCells = sorted.map(({ folder, pack }) => cell(`themes/${folder}`, pack.theme.name, pack.theme.maker, [...hasCss(pack.theme) ? [words.css] : [], ...hasTemplates(pack) ? [words.templates] : []], packApp(pack)));
	const widgetCells = [...widgets].sort(newestFirst).map((own) => {
		const { name, labels, minimumApp } = widgetLabels(own, lang);
		return cell(`widgets/${own.folder}`, name, own.check.maker, labels, minimumApp);
	});
	return [
		words.other,
		"",
		`# ${words.title}`,
		"",
		...words.lead,
		"",
		`## ${words.heading}`,
		"",
		...themeCells.length === 0 ? [words.none] : grid(themeCells),
		"",
		words.license,
		"",
		...widgetCells.length === 0 ? [] : [
			"## Widgets",
			"",
			words.widgets.lead,
			"",
			...grid(widgetCells),
			"",
			words.widgets.license,
			""
		]
	].join("\n");
}
function recheck(text) {
	const parsed = fromPackText(text);
	if (!parsed.ok || parsed.dropped.length > 0) return null;
	const { pack } = withoutGone(parsed.pack);
	const { theme } = pack;
	if (!GITHUB_NAME.test(theme.maker) || cleanText(theme.name, 40) !== theme.name || !saysSomething(theme.name)) return null;
	if (JSON.stringify(writtenPack(pack, "icons")) !== JSON.stringify(JSON.parse(text))) return null;
	return refusalOf(readPack(pack)) === null && toPackCode(pack).length <= 6e4 ? pack : null;
}
var SWATCH_KEYS = [
	"--page-bg",
	"--section-bg",
	"--tile-bg",
	"--tile-on-bg",
	"--hero-wave-fg"
];
var toHex = (value, tokens) => {
	const c = coloursOf(value, tokens)?.[0];
	if (!c) return "#000000";
	const ch = (n) => Math.max(0, Math.min(255, Math.round(n * 255))).toString(16).padStart(2, "0");
	return `#${ch(c.r)}${ch(c.g)}${ch(c.b)}`;
};
function catalogEntry({ folder, pack, date, description, hasAllowed }) {
	const { theme: file } = pack;
	const report = reportOf(readPack(pack), 0);
	const seed = shownSeed(file, REPORT_SEED) ?? REPORT_SEED;
	const swatchOf = (mode) => {
		const tokens = tokensOf(file, seed, mode);
		return SWATCH_KEYS.map((key) => toHex(tokens[key] ?? "", tokens));
	};
	return {
		folder,
		name: file.name,
		maker: file.maker,
		date,
		description,
		code: toPackCode(pack),
		minimumApp: report.minimumApp,
		hasCss: report.css !== null,
		hasTemplates: hasTemplates(pack),
		kinds: [...new Set(report.templates.flatMap((template) => template.for))],
		hasAllowed,
		userSeed: file.userSeed,
		seed: file.seed,
		report,
		swatches: {
			light: swatchOf("light"),
			dark: swatchOf("dark")
		}
	};
}
export { APP_URL, CHECK_SEEDS, CHECK_VERSION, DESCRIPTION_LENGTH, FIELDS, GALLERY_SITE_URL, GALLERY_URL, KIND_NAMES, NAME_LENGTH, PICTURE_REASONS, REASONS, REPORT_SEED, SENTENCE_LENGTH, WIDGET_FIELDS, WIDGET_REASONS, alarmColours, alarmWords, askedOf, catalogEntry, checkJson, checkSubmission, checkWidgetSubmission, cleanText, codeOf, codeOfWidget, commentText, fakesAlarm, folderName, followsLamp, frontPage, needsAllowed, newestFirst, parseIssueBody, recheck, recheckWidget, redFlagCount, refuseWidget, templatesAlone, themeJson, themePage, trialOf, widgetComment, widgetEntry, widgetJson, widgetLabels, widgetPage, widgetTitle };
