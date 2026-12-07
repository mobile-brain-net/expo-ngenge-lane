import { Skia, type SkPath } from "@shopify/react-native-skia";

import { laneSitWords } from "../laneSit";
import { laneTheme } from "../theme/laneTheme";
import type { LaneStop } from "../types";

export type LaneStoneDraw = {
  id: string;
  path: SkPath;
  marker: { cx: number; cy: number; r: number } | null;
};

export type LanePlaceLabel = {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
  label: string;
  down: boolean;
};

export type LaneDrawing = {
  field: string;
  ink: string;
  curveColor: string;
  stoneColor: string;
  markerColor: string;
  curve: SkPath;
  curveWidth: number;
  road: SkPath;
  center: SkPath;
  centerWidth: number;
  ticks: SkPath;
  tickWidth: number;
  stones: LaneStoneDraw[];
  places: LanePlaceLabel[];
};

export function lanePictureHeight(viewHeight: number, stopCount: number): number {
  const rows = Math.max(stopCount, 1);
  return Math.max(viewHeight, 176 + rows * 64);
}

export function buildHeaderN(x: number, y: number, w: number, h: number): SkPath {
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

  path.moveTo(x + stem * 0.35, y);
  path.lineTo(x + stem * 1.05, y);
  path.lineTo(x + w - stem * 0.35, y + h);
  path.lineTo(x + w - stem * 1.05, y + h);
  path.close();
  return path.build();
}

function buildCurve(x: number, y: number, w: number, arch: number): SkPath {
  const path = Skia.PathBuilder.Make();
  path.moveTo(x, y);
  path.quadTo(x + w / 2, y - arch, x + w, y);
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
  const gutter = Math.min(156, Math.max(118, width * 0.4));
  const roadW = Math.min(176, Math.max(112, width - gutter - 28));
  const roadLeft = gutter + Math.max(8, (width - gutter - 16 - roadW) / 2);
  const roadCenter = roadLeft + roadW / 2;
  const arch = Math.min(72, Math.max(48, height * 0.12));
  const curveW = roadW * 1.18;
  const curveX = roadCenter - curveW / 2;
  const curveBase = 8 + arch;
  const roadTop = curveBase + 14;
  const roadBottom = height - 12;
  const roadH = Math.max(40, roadBottom - roadTop);

  const road = Skia.PathBuilder.Make();
  road.addRRect({
    rect: { x: roadLeft, y: roadTop, width: roadW, height: roadH },
    rx: 26,
    ry: 26,
  });

  const center = Skia.PathBuilder.Make();
  center.moveTo(roadCenter, roadTop + 22);
  center.lineTo(roadCenter, roadBottom - 22);

  const ordered = [...stops].sort((a, b) => a.place - b.place);
  const span = Math.max(ordered.length, 4);
  const newest = [...ordered].reverse().find((stop) => stop.down);
  const ticks = Skia.PathBuilder.Make();
  const stones: LaneStoneDraw[] = [];
  const places: LanePlaceLabel[] = [];

  ordered.forEach((stop, index) => {
    const t = (index + 0.5) / span;
    const y = roadBottom - 28 - t * (roadH - 56);
    const radius = Math.max(15, Math.min(28, roadW * 0.16));
    const tickHalf = roadW * 0.34;
    ticks.moveTo(roadCenter - tickHalf, y);
    ticks.lineTo(roadCenter + tickHalf, y);

    if (stop.down) {
      const marker =
        newest && newest.id === stop.id
          ? { cx: roadCenter, cy: y - radius * 0.85, r: Math.max(4.5, radius * 0.2) }
          : null;
      stones.push({
        id: stop.id,
        path: buildStone(roadCenter, y + radius * 0.15, radius),
        marker,
      });
    }

    const labelH = 40;
    places.push({
      id: stop.id,
      left: 10,
      top: y - labelH / 2,
      width: gutter - 18,
      height: labelH,
      label: laneSitWords(stop.place),
      down: stop.down,
    });
  });

  return {
    field: laneTheme.field,
    ink: laneTheme.ink,
    curveColor: laneTheme.curve,
    stoneColor: laneTheme.stone,
    markerColor: laneTheme.marker,
    curve: buildCurve(curveX, curveBase, curveW, arch),
    curveWidth: Math.max(16, roadW * 0.11),
    road: road.build(),
    center: center.build(),
    centerWidth: 3,
    ticks: ticks.build(),
    tickWidth: 4,
    stones,
    places,
  };
}
