import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { LaneStopStack } from "./src/lane/navigation/LaneStopStack";
import { laneTheme } from "./src/lane/theme/laneTheme";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: laneTheme.field }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <LaneStopStack />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
