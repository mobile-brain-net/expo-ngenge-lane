import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LaneMark } from "../components/LaneMark";
import { useLaneStop } from "../hooks/useLaneStop";
import { addLaneStop, liftLaneStop } from "../store/laneStore";
import { laneTheme } from "../theme/laneTheme";

export function LaneFieldScreen() {
  const { stops } = useLaneStop();
  const insets = useSafeAreaInsets();
  const [box, setBox] = useState({ width: 0, height: 0 });
  const canLift = stops.some((stop) => stop.down);

  return (
    <View style={styles.root}>
      <View
        style={styles.mark}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setBox({ width, height });
        }}
      >
        {box.width > 0 && box.height > 0 ? <LaneMark width={box.width} height={box.height} stops={stops} /> : null}
      </View>
      <View style={[styles.actions, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable accessibilityRole="button" onPress={() => void addLaneStop()} style={styles.action}>
          <Text style={styles.actionText}>Add a stop</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={!canLift}
          onPress={() => void liftLaneStop()}
          style={styles.action}
        >
          <Text style={[styles.actionText, !canLift && styles.actionMuted]}>Lift the last stop</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: laneTheme.field,
  },
  mark: {
    flex: 1,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 8,
    backgroundColor: laneTheme.field,
  },
  action: {
    paddingVertical: 12,
  },
  actionText: {
    color: laneTheme.ink,
    fontSize: 17,
    fontWeight: "600",
  },
  actionMuted: {
    opacity: 0.35,
  },
});
