const skyline = [
  [0, 38, 15], [12, 24, 15], [24, 51, 18], [39, 39, 16], [52, 66, 18],
  [68, 46, 17], [84, 27, 17], [99, 42, 19], [115, 61, 16], [129, 39, 18],
  [146, 49, 17], [160, 67, 16], [174, 36, 18], [189, 48, 16], [201, 61, 17],
];

const swordsman = [
  "        G        G         ",
  "        GG      GG         ",
  "         GG    GG          ",
  "          GGGGGG           ",
  "         SSPSPSSS          ",
  "        SPPAAAPPS          ",
  "       SSPAAAAPPSS         ",
  "      SSPPPEEEPPSS         ",
  "      SSPAAPPAAPSS         ",
  "       SPAGGGAPSP          ",
  "       RPSAAAASPR          ",
  "      RRVPPPPPPVRR         ",
  "      RRVSSSSSSVRR         ",
  "     RRVVSASSASVRRR        ",
  "    RRRVVAAGGAAVVRRR       ",
  "   RRRVVASAAAAASVRRRS      ",
  "   RRVVPSSAAAAASVVRRPPA    ",
  "  RRVVVPPSAAAASPPASSSSPG  ",
  " RRRVVVPPGGGGGPPPPPPPP    ",
  " RRVVVVPASSSSAPPPP        ",
  " RRVVVVPAASASAPPP         ",
  " RRVVVPPASP PSAPP         ",
  "  RVVVPSAP  PSAPP         ",
  "  RVVPSAP    PSAPP        ",
  "   RVPAPP    PPAPP        ",
  "    VPSSPP   PPSAPP       ",
  "     PPPPP   PPPPPP       ",
];

const colors: Record<string, string> = {
  P: "#101223",
  S: "#b0b4c8",
  A: "#46506e",
  G: "#dec18b",
  E: "#fff3cc",
  R: "#a43d48",
  V: "#472139",
};

function drawBlade(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, length: number, blue: boolean) {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  ctx.fillStyle = blue ? "#205be1" : "#941d41";
  for (let step = 0; step < length; step++) {
    const edge = step < length - 4 ? 4 : 2;
    ctx.fillRect(Math.round(x + dx * step) - 1, Math.round(y + dy * step) - 1, edge, edge);
  }
  ctx.fillStyle = blue ? "#d5fbff" : "#fff0d5";
  for (let step = 2; step < length; step++) {
    ctx.fillRect(Math.round(x + dx * step), Math.round(y + dy * step), 2, 2);
  }
  ctx.fillStyle = "#9c615b";
  for (let step = 3; step <= 8; step++) {
    ctx.fillRect(Math.round(x - dx * step), Math.round(y - dy * step), 3, 3);
  }

  ctx.fillStyle = "#ffc279";
  for (let step = -4; step <= 4; step++) {
    ctx.fillRect(Math.round(x - dy * step), Math.round(y + dx * step), 2, 2);
  }
}

const clamp = (value: number) => Math.max(0, Math.min(1, value));

// Each strike has a preparation phase and then traces one segment of the title.
const attacks = [
  { start: 310, duration: 555, windup: .32, release: .32, guard: .35, from: 1.01, to: -1.28, advance: 9, launchX: 76, launchY: 64, tilt: -2.4, pose: 0 },
  { start: 1020, duration: 575, windup: .31, release: .31, guard: -.55, from: -1.49, to: .92, advance: 17, launchX: 96, launchY: 32, tilt: 2.2, pose: 1 },
  { start: 1750, duration: 735, windup: .28, release: .54, guard: -.65, from: -1.58, to: .82, advance: 22, launchX: 115, launchY: 29, tilt: 2.65, pose: 2 },
];

type Attack = (typeof attacks)[number];

const comboStart = attacks[0].start;
const comboEnd = attacks[2].start + attacks[2].duration;
const contactPoint = .43;
const trailExitDuration = 175;

export const introMoonlightClash = comboStart + Math.ceil(attacks[0].duration * (attacks[0].release + (1 - attacks[0].release) * contactPoint));
export const introTitleReady = comboEnd;
export const introEnd = comboEnd + trailExitDuration;

function releaseProgress(part: number, attack: Attack) {
  return clamp((part - attack.release) / (1 - attack.release));
}

function ease(part: number) {
  return part * part * (3 - 2 * part);
}

function inscriptionProgress(sweep: number) {
  return clamp((sweep - contactPoint) / (1 - contactPoint));
}

const glyphs: Record<string, string[]> = {
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  i: ["1", "0", "1", "1", "1", "1", "1"],
  n: ["00000", "00000", "11110", "10001", "10001", "10001", "10001"],
  s: ["0000", "0000", "0111", "1000", "0110", "0001", "1110"],
  e: ["00000", "00000", "01110", "10001", "11111", "10000", "01111"],
  o: ["00000", "00000", "01110", "10001", "10001", "10001", "01110"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  m: ["00000", "00000", "11010", "10101", "10101", "10101", "10101"],
};

const titlePixels: [number, number][] = [];
const flameRoots = new Map<number, number>();
const titleX = 111;
const titleY = 37;
const titleHeight = 14;
const titleCenter = titleY + titleHeight / 2;
let letterX = titleX;

const titleSegments = ["Min", "seo", "Kim"].map((part, index) => {
  if (index === 2) letterX += 4;
  const start = letterX;
  for (const letter of part) {
    const glyph = glyphs[letter];
    glyph.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] !== "1") continue;
        const pixelX = letterX + x * 2;
        const pixelY = titleY + y * 2;
        titlePixels.push([pixelX, pixelY]);
        if (!flameRoots.has(pixelX)) flameRoots.set(pixelX, pixelY);
      }
    });
    letterX += (glyph[0].length + 1) * 2;
  }
  return { start, end: letterX - 2 };
});

function drawBuilding(ctx: CanvasRenderingContext2D, elapsed: number, inkEdge: number) {
  ctx.fillStyle = "#131b33";
  ctx.fillRect(103, 24, 103, 68);
  ctx.fillStyle = "#202a48";
  ctx.fillRect(104, 25, 101, 37);
  ctx.fillStyle = "#374871";
  ctx.beginPath();
  ctx.moveTo(103, 24);
  ctx.lineTo(114, 17);
  ctx.lineTo(215, 17);
  ctx.lineTo(206, 24);
  ctx.fill();
  ctx.fillStyle = "#10182d";
  ctx.beginPath();
  ctx.moveTo(206, 24);
  ctx.lineTo(215, 17);
  ctx.lineTo(215, 85);
  ctx.lineTo(206, 92);
  ctx.fill();

  ctx.fillStyle = "#53628b";
  ctx.fillRect(105, 25, 99, 1);
  ctx.fillStyle = "#314162";
  ctx.fillRect(105, 61, 99, 2);
  for (let x = 108; x < 204; x += 12) {
    ctx.fillRect(x, 66, 1, 23);
    for (let y = 67; y < 88; y += 7) {
      ctx.fillStyle = (x + y) % 3 === 0 ? "#52627c" : "#253252";
      ctx.fillRect(x + 2, y, 7, 3);
    }
    ctx.fillStyle = "#314162";
  }

  if (inkEdge < titleX) return;

  const lightWidth = Math.min(101, Math.round(inkEdge - 101));
  const light = ctx.createLinearGradient(0, 26, 0, 69);
  light.addColorStop(0, "#318bff24");
  light.addColorStop(.53, "#438eff4d");
  light.addColorStop(1, "#0a53c400");
  ctx.fillStyle = light;
  ctx.fillRect(104, 26, lightWidth, 43);
  ctx.fillStyle = "#4188fd";
  ctx.fillRect(104, 26, lightWidth, 1);
  ctx.fillRect(104, 61, lightWidth, 1);

  ctx.globalAlpha = .46;
  ctx.fillStyle = "#2a80ff";
  for (const [x, y] of titlePixels) {
    if (x <= inkEdge) ctx.fillRect(x - 2, y - 2, 7, 7);
  }
  ctx.globalAlpha = 1;
  for (let depth = 4; depth >= 1; depth--) {
    ctx.fillStyle = depth >= 3 ? "#123477" : "#2d83e4";
    for (const [x, y] of titlePixels) {
      if (x <= inkEdge) ctx.fillRect(x + depth, y + depth, 2, 2);
    }
  }
  for (const [x, y] of titlePixels) {
    if (x > inkEdge) continue;
    ctx.fillStyle = y <= titleY + 6 ? "#e3ffff" : "#90e9ff";
    ctx.fillRect(x, y, 2, 2);
  }

  const tick = Math.floor(elapsed / 65);
  for (const [x, y] of flameRoots) {
    if (x > inkEdge) continue;
    const amount = (x * 7 + tick * 5) % 13;
    const height = 2 + amount % 7;
    const drift = (x + tick) % 3 - 1;
    ctx.fillStyle = "#2d7aff";
    ctx.fillRect(x, y - height, 2, height);
    ctx.fillStyle = "#76e7ff";
    ctx.fillRect(x + drift, y - height - 2, 1, height - 1);
    if (amount > 8) ctx.fillRect(x - drift, y - height - 5, 1, 1);
  }
}

type CrescentPoint = { x: number; y: number; width: number };

function traceCrescent(ctx: CanvasRenderingContext2D, points: CrescentPoint[], width: number, offsetX = 0, offsetY = 0) {
  ctx.beginPath();
  ctx.moveTo(points[0].x + offsetX, points[0].y + offsetY);
  for (const point of points) {
    ctx.lineTo(point.x + offsetX, point.y + offsetY);
  }
  for (let index = points.length - 1; index >= 0; index--) {
    const point = points[index];
    ctx.lineTo(point.x + offsetX - point.width * width, point.y + offsetY);
  }
  ctx.closePath();
  ctx.fill();
}

function drawMoonlightSlashes(ctx: CanvasRenderingContext2D, elapsed: number) {
  attacks.forEach((attack, index) => {
    const age = elapsed - attack.start;
    const releaseTime = attack.duration * attack.release;
    if (age <= releaseTime || age >= attack.duration + trailExitDuration) return;

    const sweep = releaseProgress(age / attack.duration, attack);
    const writing = inscriptionProgress(sweep);
    const approach = clamp(sweep / contactPoint);
    const join = approach * approach * (3 - 2 * approach);
    const exit = clamp((age - attack.duration) / trailExitDuration);
    const fade = clamp((age - releaseTime) / 42) * (1 - exit * exit);
    const target = titleSegments[index];
    const frontX = attack.launchX + (target.start - attack.launchX) * join
      + (target.end - target.start) * writing + 8 * exit;
    const centerY = attack.launchY + (titleCenter - attack.launchY) * join + 2 * exit;
    const halfHeight = titleHeight * .64 * (.76 + join * .24);
    const points: CrescentPoint[] = [];

    for (let step = 0; step <= 24; step++) {
      const part = step / 24;
      const angle = (part - .5) * 2.48;
      const taper = Math.pow(Math.sin(part * Math.PI), .85);
      points.push({
        x: frontX - (1 - Math.cos(angle)) * 13 + Math.sin(angle) * attack.tilt,
        y: centerY + Math.sin(angle) * halfHeight,
        width: .25 + 4.1 * (1 - .38 * exit) * taper,
      });
    }

    ctx.globalAlpha = fade;
    ctx.fillStyle = "#2256b9";
    traceCrescent(ctx, points, 1.48, -1.6, 1.35);

    const glow = ctx.createLinearGradient(0, centerY - halfHeight, 0, centerY + halfHeight);
    glow.addColorStop(0, "#4984ff75");
    glow.addColorStop(.46, "#6fc4ffdc");
    glow.addColorStop(1, "#425dee45");
    ctx.fillStyle = glow;
    traceCrescent(ctx, points, 1.14, .65, .45);

    const rim = ctx.createLinearGradient(0, centerY - halfHeight, 0, centerY + halfHeight);
    rim.addColorStop(0, "#5185ef");
    rim.addColorStop(.45, "#efffff");
    rim.addColorStop(.65, "#bceeff");
    rim.addColorStop(1, "#537fff");
    ctx.fillStyle = rim;
    traceCrescent(ctx, points, .52);

    if (writing > 0 && sweep < 1) {
      ctx.fillStyle = "#c3f4ff";
      ctx.fillRect(Math.round(frontX) + 1, Math.round(centerY) - 1, 2, 2);
      ctx.fillRect(Math.round(frontX) - 2, Math.round(centerY) - 4, 1, 1);
    }
    ctx.globalAlpha = 1;
  });
}

function inscriptionEdgeAt(elapsed: number) {
  let edge = titleX - 1;
  for (const [index, attack] of attacks.entries()) {
    const sweep = releaseProgress((elapsed - attack.start) / attack.duration, attack);
    const writing = inscriptionProgress(sweep);
    if (writing === 0) break;
    const { start, end } = titleSegments[index];
    edge = start + (end - start) * writing;
  }
  return edge;
}

function drawPreparation(
  ctx: CanvasRenderingContext2D,
  index: number,
  strength: number,
  handX: number,
  handY: number,
  bladeAngle: number,
  feetX: number,
) {
  const glow = Math.sin(strength * Math.PI * .86);
  const tipX = handX + Math.cos(bladeAngle) * 24;
  const tipY = handY + Math.sin(bladeAngle) * 24;
  ctx.globalAlpha = glow;

  if (index === 0) {
    ctx.fillStyle = "#79bfff";
    for (let spark = 0; spark < 7; spark++) {
      const x = tipX + (spark - 3) * 3 * (1 - strength * .7);
      const y = tipY - strength * (8 + spark % 3 * 4);
      ctx.fillRect(Math.round(x), Math.round(y), 1 + spark % 2, 2);
    }
    ctx.fillStyle = "#cef7ff";
    ctx.fillRect(Math.round(tipX - 5), Math.round(tipY), 10, 1);
  } else if (index === 1) {
    const radius = Math.round(4 + strength * 7);
    ctx.strokeStyle = "#7cb8ff";
    ctx.beginPath();
    ctx.ellipse(tipX, tipY, radius, radius * .64, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#e7fcff";
    ctx.fillRect(Math.round(tipX - radius - 2), Math.round(tipY), radius * 2 + 4, 1);
    ctx.fillRect(Math.round(tipX), Math.round(tipY - radius), 1, radius * 2);
  } else {
    const radius = 8 + strength * 22;
    ctx.strokeStyle = "#4991ff";
    ctx.beginPath();
    ctx.ellipse(feetX, 92, radius, 2 + strength * 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#97daff";
    for (let spark = 0; spark < 8; spark++) {
      const x = feetX + (spark - 3.5) * radius / 4;
      const y = 92 - strength * (7 + spark % 3 * 5);
      ctx.fillRect(Math.round(x), Math.round(y), 1, 2 + spark % 2);
    }
  }

  ctx.globalAlpha = 1;
}

// Hand coordinates in the three sprite frames keep the blade attached when the pose changes.
const spriteHands = [[73, 30], [80, 26], [72, 40]];

export function drawIntroFrame(ctx: CanvasRenderingContext2D, elapsed: number, sprite?: HTMLImageElement) {
  ctx.fillStyle = "#0c1021";
  ctx.fillRect(0, 0, 216, 112);
  ctx.fillStyle = "#171a35";
  ctx.fillRect(0, 32, 216, 66);

  for (let row = -18; row <= 18; row++) {
    const halfWidth = Math.floor(Math.sqrt(18 * 18 - row * row));
    ctx.fillStyle = row < 4 ? "#6578a2" : "#4e5e87";
    ctx.fillRect(79 - halfWidth, 32 + row, halfWidth * 2 + 1, 1);
  }

  for (const [x, y, width] of skyline) {
    ctx.fillStyle = "#202747";
    ctx.fillRect(x, y - 3, 2, 4);
    ctx.fillRect(x, y, width, 94 - y);
    for (let row = y + 5; row < 87; row += 6) {
      for (let column = x + 3; column < x + width - 2; column += 4) {
        ctx.fillStyle = (column + row) % 7 > 3 ? "#427174" : "#403359";
        ctx.fillRect(column, row, 1, 2);
      }
    }
  }
  // Stop the building lettering at the same edge the crescent has reached.
  drawBuilding(ctx, elapsed, inscriptionEdgeAt(elapsed));
  ctx.fillStyle = "#303859";
  ctx.fillRect(0, 92, 216, 2);
  ctx.fillStyle = "#101625";
  ctx.fillRect(0, 94, 216, 18);
  ctx.fillStyle = elapsed > introMoonlightClash ? "#245382" : "#253d4b";
  ctx.fillRect(0, 104, 216, 1);

  let actorX = 25;
  let lift = 0;
  let lean = 0;
  let scaleY = 1;
  let bladeAngle = attacks[0].guard;
  let pose = 0;
  let preparation: { index: number; strength: number } | undefined;

  for (const [index, attack] of attacks.entries()) {
    const age = elapsed - attack.start;
    if (age < 0) {
      if (index > 0) {
        const previous = attacks[index - 1];
        const reset = clamp(1 + age / 150);
        if (reset > 0) bladeAngle = previous.to + (attack.guard - previous.to) * ease(reset);
        if (reset > .45) pose = 0;
      }
      break;
    }

    const part = clamp(age / attack.duration);
    const windup = clamp(part / attack.windup);
    const swing = releaseProgress(part, attack);
    const pace = index === 1 ? 1 - Math.pow(1 - swing, 2.3) : ease(swing);
    const motion = Math.sin(swing * Math.PI);
    actorX += attack.advance * (index === 2 ? .24 * ease(windup) + .76 * pace : pace);
    bladeAngle = swing > 0
      ? attack.from + (attack.to - attack.from) * pace
      : attack.guard + (attack.from - attack.guard) * ease(windup);

    if (index === 2) {
      const ascent = clamp((part - attack.windup) / (attack.release - attack.windup));
      lift = part < attack.windup ? -6 * ease(windup)
        : swing === 0 ? -6 + 28 * (1 - (1 - ascent) ** 2)
          : 22 * (1 - swing ** 1.6);
      lean = swing === 0 ? -.14 * ascent : .19 * motion;
      scaleY = part < attack.windup ? 1 - .17 * windup : 1 - .17 * (1 - ascent);
      pose = part < attack.windup ? 2 : swing < .58 ? 1 : 2;
    } else {
      lift = (index === 0 ? 3 : -4) * motion;
      lean = (index === 0 ? -.12 : .24) * motion;
      scaleY = 1 - (index === 0 ? .03 : .12) * motion;
      pose = swing === 0 || index === 0 && swing < .83 ? 0 : swing < .88 ? attack.pose : 2;
    }

    if (part > 0 && part < attack.release) {
      preparation = { index, strength: part / attack.release };
    }
  }
  actorX = Math.round(actorX);
  const actorY = 39 - Math.round(lift);

  let handX = actorX + 48;
  let handY = actorY + 34;
  if (sprite) {
    const left = actorX - 22;
    const top = actorY - 9;
    const [spriteHandX, spriteHandY] = spriteHands[pose];
    const pivotX = 51;
    const pivotY = 62;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(left + pivotX, top + pivotY);
    ctx.rotate(lean);
    ctx.scale(1, scaleY);
    ctx.drawImage(sprite, pose * 88, 0, 88, 64, -pivotX, -pivotY, 88, 64);
    ctx.restore();

    const localX = spriteHandX - pivotX;
    const localY = (spriteHandY - pivotY) * scaleY;
    handX = left + pivotX + localX * Math.cos(lean) - localY * Math.sin(lean);
    handY = top + pivotY + localX * Math.sin(lean) + localY * Math.cos(lean);
  } else {
    swordsman.forEach((line, y) => {
      Array.from(line).forEach((pixel, x) => {
        if (pixel === " ") return;
        ctx.fillStyle = colors[pixel];
        ctx.fillRect(actorX + x * 2, actorY + y * 2, 2, 2);
      });
    });
  }

  const blueBlade = elapsed >= comboStart;
  drawBlade(ctx, handX, handY, bladeAngle, blueBlade ? 31 : 29, blueBlade);
  if (preparation) {
    drawPreparation(ctx, preparation.index, preparation.strength, handX, handY, bladeAngle, actorX + 30);
  }
  drawMoonlightSlashes(ctx, elapsed);
}

