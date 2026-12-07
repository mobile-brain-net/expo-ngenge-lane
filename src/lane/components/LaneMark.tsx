import { Canvas, Circle, Fill, Path } from "@shopify/react-native-skia";
import { useMemo } from "react";

import type { LaneStop } from "../types";
import { buildLaneDrawing } from "./laneDrawing";

type LaneMarkProps = {
  width: number;
  height: number;
  stops: LaneStop[];
};

export function LaneMark({ width, height, stops }: LaneMarkProps) {
  const drawing = useMemo(() => buildLaneDrawing(width, height, stops), [width, height, stops]);

  return (
    <Canvas style={{ width, height }}>
      <Fill color={drawing.field} />
      <Path path={drawing.n} color={drawing.ink} style="fill" />
      <Path
        path={drawing.curve}
        color={drawing.curveColor}
        style="stroke"
        strokeWidth={drawing.curveWidth}
        strokeCap="round"
      />
      <Path path={drawing.lane} color={drawing.ink} style="stroke" strokeWidth={drawing.laneWidth} strokeCap="round" />
      {drawing.stones.map((stone) => (
        <Path key={stone.id} path={stone.path} color={drawing.stoneColor} style="fill" />
      ))}
      {drawing.stones.map((stone) =>
        stone.marker ? (
          <Circle key={`${stone.id}-ring`} cx={stone.marker.cx} cy={stone.marker.cy} r={stone.marker.r + 2.5} color={drawing.ink} />
        ) : null,
      )}
      {drawing.stones.map((stone) =>
        stone.marker ? (
          <Circle key={`${stone.id}-mark`} cx={stone.marker.cx} cy={stone.marker.cy} r={stone.marker.r} color={drawing.markerColor} />
        ) : null,
      )}
    </Canvas>
  );
}
