import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createStaticNavigation,
  StaticParamList,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Home } from "./screens/Home";
import { ScrollDemo } from "./screens/ScrollDemo";
import { JSDemo } from "./screens/JSDemo";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Settings from "./screens/Settings";

const HomeTabs = createBottomTabNavigator({
  screens: {
    Home: {
      screen: Home,
      options: {
        title: "TSX Demo",
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="test-tube" size={size} color={color} />
        ),
      },
    },
    JSDemo: {
      screen: JSDemo,
      options: {
        title: "JS Demo",
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="test-tube" size={size} color={color} />
        ),
      },
    },
    DemoScroll: {
      screen: ScrollDemo,
      options: {
        title: "Scroll demo",
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="gesture-swipe" size={size} color={color} />
        ),
      },
    },
    Settings: {
      screen: Settings,
      options: {
        title: "Settings",
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="cog" size={size} color={color} />
        ),
      },
    },
  },
});

const RootStack = createNativeStackNavigator({
  screens: {
    HomeTabs: {
      screen: HomeTabs,
      options: {
        title: "TSX Demo",
        headerShown: false,
      },
    },
  },
});

export const Navigation = createStaticNavigation(RootStack);

type RootStackParamList = StaticParamList<typeof RootStack>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
