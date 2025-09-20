import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

// Import des pages principales
import DashboardScreen from "../screens/DashboardScreen";
import TrainingsScreen from "../screens/TrainingScreen";
import TestsScreen from "../screens/TestsScreen";
import SettingsScreen from "../screens/SettingsScreen";

// Import des sous-pages de Settings
import AccountScreen from "../screens/AccountScreen";
import ConfidentialityScreen from "../screens/ConfidentialityScreen";
import NotificationsScreen from "../screens/Notification";
import SecurityScreen from "../screens/Security";
import PaymentsScreen from "../screens/Paiements";
import AdsScreen from "../screens/Ads";
import HelpScreen from "../screens/Help";
import InviteFriendsScreen from "../screens/InviteFriend";
import AboutScreen from "../screens/About";

// 1. Define param lists
export type TrainingsStackParamList = {
  Training: undefined;
  // Add other screens as needed
};

export type TestsStackParamList = {
  Tests: undefined;
  // Add other screens as needed
};

// 2. Create stacks with types
const TrainingsStackNav = createNativeStackNavigator<TrainingsStackParamList>();
const TestsStackNav = createNativeStackNavigator<TestsStackParamList>();


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ⚡ Stack imbriqué pour Settings
function SettingsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="SettingsMain"
        component={SettingsScreen}
        options={{ title: "Paramètres" }}
      />
      <Stack.Screen name="Account" component={AccountScreen} options={{ title: "Compte" }} />
      <Stack.Screen name="Confidentiality" component={ConfidentialityScreen} options={{ title: "Confidentialité" }} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ title: "Notifications" }} />
      <Stack.Screen name="Security" component={SecurityScreen} options={{ title: "Sécurité" }} />
      <Stack.Screen name="Payments" component={PaymentsScreen} options={{ title: "Paiements" }} />
      <Stack.Screen name="Ads" component={AdsScreen} options={{ title: "Publicités" }} />
      <Stack.Screen name="Help" component={HelpScreen} options={{ title: "Aide" }} />
      <Stack.Screen name="InviteFriends" component={InviteFriendsScreen} options={{ title: "Inviter des amis" }} />
      <Stack.Screen name="About" component={AboutScreen} options={{ title: "À propos" }} />
    </Stack.Navigator>
  );
}

// ⚡ Stack imbriqué pour Trainings
function TrainingsStack() {
  return (
    <TrainingsStackNav.Navigator>
      <TrainingsStackNav.Screen name="Training" component={TrainingsScreen} options={{ title: "Entraînements" }} />
      {/* Add more screens here */}
    </TrainingsStackNav.Navigator>
  );
}

// ⚡ Stack imbriqué pour Tests
function TestsStack() {
  return (
    <TestsStackNav.Navigator>
      <TestsStackNav.Screen name="Tests" component={TestsScreen} options={{ title: "Tests" }} />
      {/* Add more screens here */}
    </TestsStackNav.Navigator>
  );
}

export default function DashboardTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Dashboard") {
            iconName = "home";
          } else if (route.name === "Trainings") {
            iconName = "book";
          } else if (route.name === "Tests") {
            iconName = "create";
          } else if (route.name === "Settings") {
            iconName = "settings";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#007AFF",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Trainings" component={TrainingsStack} />
      <Tab.Screen name="Tests" component={TestsStack} />
      <Tab.Screen name="Settings" component={SettingsStack} />
    </Tab.Navigator>
  );
}
