import { DefaultTheme, NavigationContainer, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text } from "react-native";

import { LaneFieldScreen } from "../screens/LaneFieldScreen";
import { LaneNotesScreen } from "../screens/LaneNotesScreen";
import { LanePageScreen } from "../screens/LanePageScreen";
import { laneTheme } from "../theme/laneTheme";

export type LaneStopStackParamList = {
  LaneField: undefined;
  LaneNotes: undefined;
  LanePage: undefined;
};

const Stack = createNativeStackNavigator<LaneStopStackParamList>();

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: laneTheme.field,
    card: laneTheme.field,
    text: laneTheme.ink,
    primary: laneTheme.ink,
    border: laneTheme.ink,
    notification: laneTheme.field,
  },
};

export function LaneStopStack() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="LaneField"
        screenOptions={{
          headerStyle: { backgroundColor: laneTheme.field },
          headerTintColor: laneTheme.ink,
          headerTitleStyle: { fontWeight: "600" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: laneTheme.field },
        }}
      >
        <Stack.Screen
          name="LaneField"
          component={LaneFieldScreen}
          options={({ navigation }) => ({
            title: "Lane",
            headerRight: () => (
              <Pressable accessibilityRole="button" onPress={() => navigation.navigate("LaneNotes")} hitSlop={8}>
                <Text style={styles.notes}>Notes</Text>
              </Pressable>
            ),
          })}
        />
        <Stack.Screen name="LaneNotes" component={LaneNotesScreen} options={{ title: "Lane notes" }} />
        <Stack.Screen name="LanePage" component={LanePageScreen} options={{ title: "The lane" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  notes: {
    color: laneTheme.ink,
    fontSize: 16,
    fontWeight: "600",
    paddingRight: 4,
  },
});
