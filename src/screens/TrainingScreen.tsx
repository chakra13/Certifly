// TrainingScreen.tsx
import React from "react";
import { View, Text, Button } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "Training">;

export default function TrainingScreen({ navigation }: Props) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Page des Entraînements</Text>
      <Button title="TCF" onPress={() => navigation.navigate("TCF")} />
      <Button title="TEF" onPress={() => navigation.navigate("TEF")} />
      <Button title="IELTS" onPress={() => navigation.navigate("IELTS")} />
      <Button title="Résultats" onPress={() => navigation.navigate("Résultats")} />
      <Button title="Corrections" onPress={() => navigation.navigate("Corrections")} />
    </View>
  );
}
