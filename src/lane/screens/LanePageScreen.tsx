import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

import { useLaneStop } from "../hooks/useLaneStop";
import { renderLanePage } from "../renderLanePage";
import { laneTheme } from "../theme/laneTheme";

export function LanePageScreen() {
  const { stops } = useLaneStop();
  const html = renderLanePage(stops);

  return (
    <WebView
      source={{ html }}
      originWhitelist={["about:blank"]}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: laneTheme.field,
  },
});
