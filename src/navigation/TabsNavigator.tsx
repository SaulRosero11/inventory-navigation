import { RootTabParamList } from "./typesNavigation";
import { ListScreen } from "../screens/ListScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import { CartScreen } from "../screens/CartScreen";
import { AboutScreen } from "../screens/AboutScreen";
import { useCart } from "../context/CartContext";

const Tab = createBottomTabNavigator<RootTabParamList>();

export const TabsNavigator = () => {
  const { totalItems } = useCart();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: "#4f46E5" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
        headerShown: true,
        tabBarActiveTintColor: "#4f46E5",
        tabBarLabelStyle: { fontWeight: "bold", fontSize: 12 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={ListScreen}
        options={{
          title: "Catálogo",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="list-ul" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: "Compras",
          tabBarBadge: totalItems > 0 ? totalItems : undefined,
          tabBarBadgeStyle: { backgroundColor: "#EF4444" },
          tabBarIcon: ({ color }) => (
            <Feather name="shopping-cart" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: "Acerca de",
          tabBarIcon: ({ color }) => (
            <AntDesign name="info-circle" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
