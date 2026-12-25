'use strict';

// 与城市模型共用米制坐标。相机只在地面移动，俯仰不影响行走速度。
function createStreets(plots, landmarks) {
  const [duomo, canal, village, shops, palace, stairs, fair, hall] = landmarks;
  const eye = 1.72;
  const ramp = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));

  // 把占地按街块分桶，沿墙保留肩宽。长廊和骑楼的通道不能封死。
  const bins = new Map();
  const cell = v => Math.floor(v / 12);
  function block(x, z, w, d, round = false) {
    const shape = {x, z, w, d, round};
    for (let i = cell(x - w); i <= cell(x + w); ++i) {
      for (let j = cell(z - d); j <= cell(z + d); ++j) {
        const key = 64 * i + j;
        if (!bins.has(key)) bins.set(key, []);
        bins.get(key).push(shape);
      }
    }
  }
  function circle(site, x, z, r) {
    block(site[0] + x, site[1] + z, r, r, true);
  }
  for (const [x, z, w, d, , kind] of plots) {
    if (kind === 'tree') {
      const r = w * .76 + .35;
      block(x, z, r, r, true);
    } else if (kind === 'portico') {
      const n = d > 70 ? 14 : 12;
      const side = Math.sign(x - (d > 70 ? fair : duomo)[0]);
      for (let i = 0; i <= n; i++) block(x - side * w / 2, z + d * (i / n - .5), .78, .75);
    } else if (kind !== 'gallery') {
      block(x, z, w / 2 + .56, d / 2 + .56);
    }
  }
  // 单独处理模型里没有登记为房屋的摊位、廊柱、木马、灯柱和街心泉。
  circle(fair, 0, 76.91, 5.3);
  for (const s of [-1, 1]) {
    // 渲染器若提供摊位布局，沿用实际位置；独立检查时使用离线快照。
    const stalls = typeof boothLine === 'function' ? boothLine(s) :
      [50.31, 59.46, 68.67, 77.87, 86.27, 94.36, 108.71].map(z => ({x:s * (z > 100 ? 12.35 : 11.65), z}));
    for (const {x,z} of stalls) {
      block(fair[0] + x, fair[1] + z, 3.36, 3.55);
    }
    for (const z of [48.351,81.788,97.532]) circle(fair, s * 10.416, z, .72);
    for (let j = 0; j <= 7; ++j) {
      for (const t of [-1, 1]) circle(hall, s * 6.28, t * (8.72 + 30 * j / 7), .83);
    }
    for (let j = 0; j < 4; ++j) circle(duomo, s * 10.02, 22 + j * 16.62, .62);
    for (let j = 0; j < 6; ++j) circle(fair, s * 16.35, 23 + j * 13, .62);
    circle(shops, s * 8.343, 4.16, .62);
    circle(shops, s * 5.232, .946, .9);
    circle(canal, s * 5.616, 4.689, .65);
    circle(canal, s * 15.862, 4.719, .65);
  }
  for (const x of [-9.62, -1.75, 2.326, 6.858, 11.341]) circle(palace, x, .86, .8);
  for (const p of [[-112,114],[53,-48],[42,14],[-64,148],[-47,-83],[147,18],[-27,176],[120,173]]) {
    circle(p, 0, 0, 3.55);
  }

  // 台阶用连续坡面连接踏面，沿弧形前缘抬高视点，休息平台保持水平。
  // a 是距中轴的距离，u 沿台阶向上为正。NaN 表示不可站立。
  function fan(a, u, upper) {
    const [base, height, start, end, bend, split, rest, bottom, mid, waist, top] = upper
      ? [14.1, 3.68, 20.2, 26.756, .69, 2.768, 1.02, 5.84, 4.97, 4.97, 4.25]
      : [0, 6.6, 0, 12, 2.19, 4.228, 2.94, 13.38, 10.06, 8.53, 6.28];
    const ratio = split / (end - start - rest);
    const arc = (w, k) => bend * k * k * Math.max(0, 1 - a * a / (w * w));
    const front = start - arc(bottom, 1);
    const landing = start + split - arc(mid, 1 - ratio);
    const back = start + split + rest - arc(waist, 1 - ratio);
    const low = ramp(u, front, landing), high = ramp(u, back, end);
    const width = u < landing
      ? bottom + (mid - bottom) * low * (1.64 - .64 * low)
      : waist + (top - waist) * high * (1.2 - .2 * high);
    if ((upper || u >= front - .45) && a > width - .7) return NaN;
    return base + height * (low * ratio + high * (1 - ratio));
  }
  // 左右两条折返梯各有外侧半平台和六级转角梯，避开中间石墙与花坛。
  function turn(a, u, upper) {
    const [first, last, base, rise, inner, outer] = upper
      ? [26.756, 35.64, 17.78, 8.16, 4.1, 10.05]
      : [12, 20.2, 6.6, 7.5, 5.84, 10.63];
    const front = first + .56, divider = (front + last - .84) / 2;
    if (a > 12.63) return NaN;
    if (a < inner - .45) {
      if (u < first + (upper ? 2.4 : 1.66)) return base;
      return u > divider + .49 ? base + rise : NaN;
    }
    if (u < front + .45 || u > last - 1.31) return NaN;
    const half = base + rise * .426;
    if (a > outer + .32) return half + 1.16 * ramp(u, front + .984, front + 3.024);
    if (Math.abs(u - divider) < .39) return NaN;
    const f = ramp(a, inner, outer);
    return u < divider ? base + f * rise * .426 : base + rise - f * (rise * .574 - 1.16);
  }
  function hillside(x, u) {
    const a = Math.abs(x);
    if (u >= 44.6 && u < 54.17) return .048; // 山顶街道下的东西向隧道
    if (u >= 54.17) return x > -19.9 && x < 14 && u < 78.5 ? NaN : 0;
    if (u < 12) return fan(a, u, false);
    if (u < 19.5) return turn(a, u, false);
    if (u < 26.756) return fan(a, u, true);
    if (u < 35.64) return turn(a, u, true);
    return a < 4.15 && u < 43.15 ? 25.94 : NaN;
  }
  function terrain(x, z) {
    if (x < -197 || x > 197 || z < -148 || z > 228) return NaN;
    const a = Math.abs(x - canal[0]), v = z - canal[1];
    if (v > -36.4 && v < 33.4 && a < 82.94) {
      if (v > 3.4 && Math.min(Math.abs(x + 161), Math.abs(x + 61)) < 2.46) {
        return .35 * ramp(v, 3.4, 4.25);
      }
      if (v > 4.88) return NaN;
      if (a < 5.23 && Math.abs(v - 2.307) < .732) return .074 + 1.404 * ramp(a, 4.911, 1.136);
      if (a < 5.23 && (a < 4.03 || Math.abs(v - 2.307) < 1.68)) return NaN;
    }
    const u = stairs[1] - z;
    if (Math.abs(x - stairs[0]) < 34.56 && u > -2.7 && u < 78.5) return hillside(x - stairs[0], u);
    const vx = x - village[0], vz = village[1] - z;
    if (vz > 42 && vx < 73) return NaN;
    if (vz > 4 && Math.abs(vx) < 36.45) {
      if (vx > 3.46 && vx < 6.36 && vz < 27.1) return 2.64 * ramp(vz, 4.25, 27.23);
      if (vz > 10.45 || (vx > 2.63 && vx < 7.47)) return NaN;
    }
    const gx = Math.abs(x - hall[0]), gz = Math.abs(z - hall[1]);
    if ((gx < 8.1 && gz < 38.72) || (gx < 13.67 && gz < 5.62)) return .154;
    if (Math.abs(x - duomo[0]) < 35 && z >= duomo[1]) return 1.62 * ramp(z - duomo[1], 9.3, 5.6);
    if (Math.abs(x - fair[0]) < 21 && z >= fair[1]) return 1.44 * ramp(z - fair[1], 6.7, 3.32);
    return 0;
  }
  function ground(x, z) {
    return terrain(x, z) || 0;
  }
  function allowed(x, z) {
    if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(terrain(x, z))) return false;
    const near = bins.get(64 * cell(x) + cell(z));
    if (near) for (const b of near) {
      const dx = x - b.x, dz = z - b.z;
      if (b.round ? dx * dx + dz * dz < b.w * b.w : Math.abs(dx) < b.w && Math.abs(dz) < b.d) return false;
    }
    return true;
  }

  // 每次最多移动 16 厘米。斜向遇阻时保留切向分量，低帧率也不能越墙或跳层。
  function move(camera, forward, right) {
    const {yaw} = camera;
    const distance = Math.hypot(forward, right);
    if (!Number.isFinite(distance) || distance > 640 || !Number.isFinite(yaw)) return;
    const steps = Math.max(1, Math.ceil(distance / .16));
    const dx = (Math.sin(yaw) * forward + Math.cos(yaw) * right) / steps;
    const dz = (Math.sin(yaw) * right - Math.cos(yaw) * forward) / steps;
    let h = ground(camera.x, camera.z);
    function step(x, z) {
      if (!allowed(x, z)) return false;
      const next = ground(x, z);
      if (Math.abs(next - h) > .39) return false;
      camera.x = x;
      camera.z = z;
      h = next;
      return true;
    }
    for (let i = 0; i < steps; ++i) {
      if (step(camera.x + dx, camera.z + dz)) continue;
      if (dx && step(camera.x + dx, camera.z)) continue;
      if (!dz || !step(camera.x, camera.z + dz)) break;
    }
    camera.y = eye + h;
  }
  // 各站使用局部坐标；目标点与相机都随地标移动。
  function start(site, x, z, tx, ty, tz, fov) {
    const yaw = Math.atan2(tx - x, z - tz);
    const y = eye + ground(site[0] + x, site[1] + z);
    const pitch = Math.atan2(ty - y, Math.hypot(tx - x, tz - z));
    return {x: site[0] + x, y, z: site[1] + z, yaw, pitch, fov};
  }
  const starts = [
    start(duomo, -7.8, 116, 3.6, 16.8, 20, 62),
    start(canal, 7.7, 3.17, 0, 2.82, 2.31, 67),
    start(village, -2.7, 25, .7, 5.7, -3, 63),
    start(shops, -7, 16, 0, 6, 0, 68),
    start(palace, 7.2, 20, -1, 8, 0, 67),
    start(stairs, 1.75, 23, -.6, 14, -16, 68),
    start(fair, -4.6, 98, 0, 4.58, 76.91, 65),
    start(hall, -1.82, 23.9, 0, 8.8, 0, 71)
  ];
  return {starts, move, ground, allowed};
}
