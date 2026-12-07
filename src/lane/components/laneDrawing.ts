import { Skia, type SkPath } from "@shopify/react-native-skia";

import type { LaneStop } from "../types";
import { laneTheme } from "../theme/laneTheme";

export type LaneStoneDraw = {
  id: string;
  path: SkPath;
  marker: { cx: number; cy: number; r: number } | null;
};

export type LaneDrawing = {
  field: string;
  ink: string;
  curveColor: string;
  stoneColor: string;
  markerColor: string;
  n: SkPath;
  curve: SkPath;
  curveWidth: number;
  lane: SkPath;
  laneWidth: number;
  stones: LaneStoneDraw[];
};

function buildN(x: number, y: number, w: number, h: number): SkPath {
  const stem = w * 0.26;
  const path = Skia.PathBuilder.Make();
  path.moveTo(x, y);
  path.lineTo(x + stem, y);
  path.lineTo(x + stem, y + h);
  path.lineTo(x, y + h);
  path.close();

  path.moveTo(x + w - stem, y);
  path.lineTo(x + w, y);
  path.lineTo(x + w, y + h);
  path.lineTo(x + w - stem, y + h);
  path.close();

  const topL = x + stem * 0.35;
  const topR = x + stem * 1.05;
  const botL = x + w - stem * 1.05;
  const botR = x + w - stem * 0.35;
  path.moveTo(topL, y);
  path.lineTo(topR, y);
  path.lineTo(botR, y + h);
  path.lineTo(botL, y + h);
  path.close();
  return path.build();
}

function buildCurve(x: number, y: number, w: number, arch: number): SkPath {
  const path = Skia.PathBuilder.Make();
  path.moveTo(x, y);
  path.quadTo(x + w / 2, y - arch, x + w, y);
  return path.build();
}

function buildLane(x: number, y: number, w: number): SkPath {
  const path = Skia.PathBuilder.Make();
  path.moveTo(x, y);
  path.lineTo(x + w, y);
  return path.build();
}

function buildStone(cx: number, baseY: number, r: number): SkPath {
  const path = Skia.PathBuilder.Make();
  path.moveTo(cx - r, baseY);
  path.quadTo(cx - r, baseY - r * 2.05, cx, baseY - r * 1.55);
  path.quadTo(cx + r, baseY - r * 2.05, cx + r, baseY);
  path.close();
  return path.build();
}

export function buildLaneDrawing(width: number, height: number, stops: LaneStop[]): LaneDrawing {
  const nWidth = Math.min(width * 0.46, height * 0.34);
  const nHeight = nWidth * 1.18;
  const nX = (width - nWidth) / 2;
  const nY = Math.max(16, height * 0.05);
  const arch = Math.min(48, nWidth * 0.28);
  const curveWidth = nWidth * 1.2;
  const curveX = (width - curveWidth) / 2;
  const curveBase = nY + nHeight + arch + 18;
  const laneSpan = Math.min(width * 0.84, curveWidth * 1.28);
  const laneX = (width - laneSpan) / 2;
  const laneY = Math.min(height - 24, curveBase + 16);
  const maxPlace = stops.reduce((max, stop) => Math.max(max, stop.place), 1);
  const slot = laneSpan / (maxPlace + 1);
  const radius = Math.max(9, Math.min(26, slot * 0.36));
  const newest = [...stops].reverse().find((stop) => stop.down);

  const stones: LaneStoneDraw[] = stops
    .filter((stop) => stop.down)
    .map((stop) => {
      const cx = laneX + slot * stop.place;
      const path = buildStone(cx, laneY, radius);
      const marker =
        newest && newest.id === stop.id
          ? { cx, cy: laneY - radius * 1.15, r: Math.max(4, radius * 0.22) }
          : null;
      return { id: stop.id, path, marker };
    });

  return {
    field: laneTheme.field,
    ink: laneTheme.ink,
    curveColor: laneTheme.curve,
    stoneColor: laneTheme.stone,
    markerColor: laneTheme.marker,
    n: buildN(nX, nY, nWidth, nHeight),
    curve: buildCurve(curveX, curveBase, curveWidth, arch),
    curveWidth: Math.max(10, curveWidth * 0.075),
    lane: buildLane(laneX, laneY, laneSpan),
    laneWidth: 7,
    stones,
  };
}
