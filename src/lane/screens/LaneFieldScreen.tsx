import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LaneGlyph, LaneStopMark } from "../components/LaneStopMark";
import { lanePictureHeight } from "../components/laneDrawing";
import { useLaneStop } from "../hooks/useLaneStop";
import { laneTally } from "../laneSit";
import type { LaneStopStackParamList } from "../navigation/LaneStopStack";
import { addLaneStop, liftLaneStop } from "../store/laneStore";
import { laneTheme } from "../theme/laneTheme";

type Props = NativeStackScreenProps<LaneStopStackParamList, "LaneField">;

export function LaneFieldScreen({ navigation }: Props) {
  const { stops } = useLaneStop();
  const insets = useSafeAreaInsets();
  const [box, setBox] = useState({ width: 0, height: 0 });
  const canLift = stops.some((stop) => stop.down);
  const downCount = stops.filter((stop) => stop.down).length;
  const pictureHeight = lanePictureHeight(box.height, stops.length);
  const bottomPad = Math.max(insets.bottom, 28) + 16;

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <LaneGlyph />
        <Text style={styles.tally}>{laneTally(downCount)}</Text>
      </View>
      <View
        style={styles.picture}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setBox({ width, height });
        }}
      >
        {box.width > 0 && box.height > 0 ? (
          <ScrollView
            style={styles.pictureScroll}
            contentContainerStyle={styles.pictureContent}
            showsVerticalScrollIndicator={pictureHeight > box.height + 8}
          >
            <LaneStopMark width={box.width} height={pictureHeight} stops={stops} />
          </ScrollView>
        ) : null}
      </View>
      <View style={[styles.actions, { paddingBottom: bottomPad }]}>
        <Pressable
          accessibilityRole="button"
          onPress={() => void addLaneStop()}
          style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}
        >
          <Text style={styles.actionText}>Add a stop</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={!canLift}
          onPress={() => void liftLaneStop()}
          style={({ pressed }) => [styles.action, !canLift && styles.actionMuted, pressed && canLift && styles.actionPressed]}
        >
          <Text style={styles.actionText}>Lift the last stop</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("LanePage")}
          style={({ pressed }) => [styles.pageAction, pressed && styles.actionPressed]}
        >
          <Text style={styles.actionText}>Open the lane</Text>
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 4,
  },
  tally: {
    flex: 1,
    color: laneTheme.ink,
    fontSize: 20,
    lineHeight: 24,
    fontWeight: "700",
  },
  picture: {
    flex: 1,
  },
  pictureScroll: {
    flex: 1,
  },
  pictureContent: {
    flexGrow: 1,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: laneTheme.field,
  },
  pageAction: {
    width: "100%",
    minHeight: 56,
    borderRadius: 12,
    backgroundColor: laneTheme.curve,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  action: {
    flex: 1,
    minHeight: 56,
    borderRadius: 12,
    backgroundColor: laneTheme.ink,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  actionPressed: {
    opacity: 0.82,
  },
  actionMuted: {
    opacity: 0.4,
  },
  actionText: {
    color: laneTheme.stone,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: "700",
    textAlign: "center",
  },
});
