import { createStackNavigator } from "@react-navigation/stack";
import { RootStackParamList } from "./typesNavigation";
import { TabsNavigator } from "./TabsNavigator";
import { DetailScreen } from "../screens/DetailScreen";

const Stack = createStackNavigator<RootStackParamList>();

export const MainNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#4f46E5" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={TabsNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: "Detalle del Producto" }}
      />
    </Stack.Navigator>
  );
};
