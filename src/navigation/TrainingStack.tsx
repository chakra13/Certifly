import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TrainingScreen from "../screens/TrainingScreen";
import TCFScreen from "../screens/TCFScreen";
import TEFScreen from "../screens/TEFScreen";
import IELTSScreen from "../screens/IELTSScreen";
import ResultsScreen from "../screens/ResultsScreen";
import CorrectionsScreen from "../screens/CorrectionsScreen";

// 1. Define the param list
export type TrainingStackParamList = {
  Training: undefined;
  TCF: undefined;
  TEF: undefined;
  IELTS: undefined;
  Résultats: undefined;
  Corrections: undefined;
};

// 2. Pass it to createNativeStackNavigator
const Stack = createNativeStackNavigator<TrainingStackParamList>();

export default function TrainingStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Training" component={TrainingScreen} />
      <Stack.Screen name="TCF" component={TCFScreen} />
      <Stack.Screen name="TEF" component={TEFScreen} />
      <Stack.Screen name="IELTS" component={IELTSScreen} />
      <Stack.Screen name="Résultats" component={ResultsScreen} />
      <Stack.Screen name="Corrections" component={CorrectionsScreen} />
    </Stack.Navigator>
  );
}
