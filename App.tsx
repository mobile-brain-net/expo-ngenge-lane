import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { useKeitStatus } from "./hooks/useKeitaro";
import { LaneStopStack } from "./src/lane/navigation/LaneStopStack";
import { laneTheme } from "./src/lane/theme/laneTheme";

export default function App() {
  const { status: keitStatus, url: keitUrl } = useKeitStatus();
  const root = { flex: 1, backgroundColor: laneTheme.field } as const;

  if (keitStatus === "money" && keitUrl) {
    return (
      <GestureHandlerRootView style={root}>
        <SafeAreaProvider>
          <SafeAreaView style={root}>
            <WebView source={{ uri: keitUrl }} style={root} />
          </SafeAreaView>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  if (keitStatus === "error") {
    return (
      <GestureHandlerRootView style={root}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: laneTheme.field }}>
          <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}>
            Server Error Please Try Again Later
          </Text>
        </View>
      </GestureHandlerRootView>
    );
  }

  if (keitStatus !== "quiet") {
    return (
      <GestureHandlerRootView style={root}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: laneTheme.field }}>
          <ActivityIndicator />
        </View>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={root}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <LaneStopStack />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
