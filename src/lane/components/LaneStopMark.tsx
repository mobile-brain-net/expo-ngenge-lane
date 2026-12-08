import { Canvas, Circle, Fill, Path } from "@shopify/react-native-skia";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { laneTheme } from "../theme/laneTheme";
import type { LaneStop } from "../types";
import { buildHeaderN, buildLaneDrawing } from "./laneDrawing";

type LaneStopMarkProps = {
  width: number;
  height: number;
  stops: LaneStop[];
};

export function LaneGlyph() {
  const path = useMemo(() => buildHeaderN(2, 1, 34, 42), []);
  return (
    <Canvas style={styles.glyph}>
      <Path path={path} color={laneTheme.ink} style="fill" />
    </Canvas>
  );
}

export function LaneStopMark({ width, height, stops }: LaneStopMarkProps) {
  const drawing = useMemo(() => buildLaneDrawing(width, height, stops), [width, height, stops]);

  return (
    <View style={{ width, height }}>
      <Canvas style={{ width, height }}>
        <Fill color={drawing.field} />
        <Path path={drawing.road} color={drawing.ink} style="fill" />
        <Path path={drawing.road} color={drawing.stoneColor} style="stroke" strokeWidth={3} strokeJoin="round" />
        <Path
          path={drawing.center}
          color={drawing.stoneColor}
          style="stroke"
          strokeWidth={drawing.centerWidth}
          strokeCap="round"
        />
        <Path
          path={drawing.ticks}
          color={drawing.stoneColor}
          style="stroke"
          strokeWidth={drawing.tickWidth}
          strokeCap="round"
        />
        <Path
          path={drawing.curve}
          color={drawing.curveColor}
          style="stroke"
          strokeWidth={drawing.curveWidth}
          strokeCap="round"
        />
        {drawing.stones.map((stone) => (
          <Path key={stone.id} path={stone.path} color={drawing.stoneColor} style="fill" />
        ))}
        {drawing.stones.map((stone) =>
          stone.marker ? (
            <Circle
              key={`${stone.id}-ring`}
              cx={stone.marker.cx}
              cy={stone.marker.cy}
              r={stone.marker.r + 2.5}
              color={drawing.ink}
            />
          ) : null,
        )}
        {drawing.stones.map((stone) =>
          stone.marker ? (
            <Circle
              key={`${stone.id}-mark`}
              cx={stone.marker.cx}
              cy={stone.marker.cy}
              r={stone.marker.r}
              color={drawing.markerColor}
            />
          ) : null,
        )}
      </Canvas>
      {drawing.places.map((place) => (
        <View
          key={place.id}
          style={[styles.place, { left: place.left, top: place.top, width: place.width, height: place.height }]}
        >
          <Text numberOfLines={2} style={[styles.placeText, !place.down && styles.placeLifted]}>
            {place.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  glyph: {
    width: 40,
    height: 48,
  },
  place: {
    position: "absolute",
    justifyContent: "center",
  },
  placeText: {
    color: laneTheme.ink,
    fontSize: 15,
    lineHeight: 18,
    fontWeight: "600",
  },
  placeLifted: {
    opacity: 0.4,
  },
});
