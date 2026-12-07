import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLaneStop } from "../hooks/useLaneStop";
import { laneSitWords, laneTally } from "../laneSit";
import { laneTheme } from "../theme/laneTheme";

export function LaneNotesScreen() {
  const { stops } = useLaneStop();
  const insets = useSafeAreaInsets();
  const ordered = [...stops].sort((a, b) => a.place - b.place);
  const downCount = ordered.filter((stop) => stop.down).length;

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[styles.list, { paddingBottom: Math.max(insets.bottom, 24) }]}
    >
      <Text style={styles.tally}>{laneTally(downCount)}</Text>
      {ordered.map((stop) => (
        <View key={stop.id} style={styles.row}>
          <Text style={styles.place}>Stop {stop.place}</Text>
          <Text style={styles.sit}>{laneSitWords(stop.place)}</Text>
          <Text style={styles.state}>{stop.down ? "Still down" : "Lifted"}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: laneTheme.field,
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  tally: {
    color: laneTheme.ink,
    fontSize: 16,
    marginBottom: 8,
  },
  row: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: laneTheme.ink,
  },
  place: {
    color: laneTheme.ink,
    fontSize: 13,
  },
  sit: {
    color: laneTheme.ink,
    fontSize: 18,
    fontWeight: "600",
    marginTop: 2,
  },
  state: {
    color: laneTheme.ink,
    fontSize: 15,
    marginTop: 4,
  },
});
