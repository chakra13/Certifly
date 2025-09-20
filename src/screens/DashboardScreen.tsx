import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Circle } from "react-native-svg";
import { useNavigation } from "@react-navigation/native";

function ProgressRing({ size = 140, stroke = 12, progress = 0.45, trackColor = "#E5E7EB", progressColor = "#3B82F6" }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <View style={{ width: size, height: size, justifyContent: "center", alignItems: "center" }}>
      <Svg width={size} height={size}>
        <Circle
          stroke={trackColor}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
        />
        <Circle
          stroke={progressColor}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          rotation="-90"
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>
      <View style={styles.progressCenter}>
        <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
        <Text style={styles.progressSub}>objectif</Text>
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const navigation: any = useNavigation();

  const goTrainings = () => navigation.navigate("Trainings");
  const goTests = () => navigation.navigate("Tests");
  const goResults = () => navigation.navigate("Trainings", { screen: "Résultats" });
  const goCorrections = () => navigation.navigate("Trainings", { screen: "Corrections" });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      {/* Header / Profil rapide */}
      <View style={styles.welcomeCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.hello}>👋 Bonjour, John</Text>
          <Text style={styles.motivation}>Tu as complété 45% de ton objectif cette semaine.</Text>
        </View>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color="#3B82F6" />
        </View>
      </View>

      {/* Progression globale */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Progression globale</Text>
        <View style={styles.progressRow}>
          <ProgressRing progress={0.45} />
          <View style={{ flex: 1, marginLeft: 16 }}>
            <View style={styles.progressLineItem}>
              <View style={[styles.dot, { backgroundColor: "#3B82F6" }]} />
              <Text style={styles.progressLabel}>Entraînements cette semaine</Text>
              <Text style={styles.progressValue}>5 / 10</Text>
            </View>
            <View style={styles.progressLineItem}>
              <View style={[styles.dot, { backgroundColor: "#10B981" }]} />
              <Text style={styles.progressLabel}>Tests blancs complétés</Text>
              <Text style={styles.progressValue}>2 / 5</Text>
            </View>
            <View style={styles.progressLineItem}>
              <View style={[styles.dot, { backgroundColor: "#F59E0B" }]} />
              <Text style={styles.progressLabel}>Streak (jours)</Text>
              <Text style={styles.progressValue}>3 🔥</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Actions rapides */}
      <View style={styles.quickRow}>
        <TouchableOpacity style={styles.quick} onPress={goTrainings}>
          <Ionicons name="book" size={24} color="#3B82F6" />
          <Text style={styles.quickText}>Entraînements</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quick} onPress={goTests}>
          <Ionicons name="create" size={24} color="#3B82F6" />
          <Text style={styles.quickText}>Tests</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quick} onPress={goResults}>
          <Ionicons name="stats-chart" size={24} color="#3B82F6" />
          <Text style={styles.quickText}>Résultats</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quick} onPress={goCorrections}>
          <Ionicons name="checkmark-done" size={24} color="#3B82F6" />
          <Text style={styles.quickText}>Corrections</Text>
        </TouchableOpacity>
      </View>

      {/* Derniers résultats */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Derniers résultats</Text>
        <View style={styles.resultRow}>
          <Ionicons name="document-text" size={20} color="#6B7280" />
          <Text style={styles.resultText}>TCF : 350 pts</Text>
          <Text style={styles.resultDeltaUp}>+20</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.resultRow}>
          <Ionicons name="document-text" size={20} color="#6B7280" />
          <Text style={styles.resultText}>IELTS : 6.5</Text>
          <Text style={styles.resultDeltaUp}>+0.5</Text>
        </View>
      </View>

      {/* Prochain objectif / rappel */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Prochain objectif</Text>
        <View style={styles.objectiveRow}>
          <Ionicons name="calendar" size={22} color="#3B82F6" />
          <Text style={styles.objectiveText}>Test blanc IELTS prévu le 15/09</Text>
        </View>
        <TouchableOpacity style={styles.cta} onPress={goTrainings}>
          <Ionicons name="play" size={18} color="#fff" />
          <Text style={styles.ctaText}>Commencer un entraînement</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const CARD_SHADOW = {
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 16,
  },
  welcomeCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    ...CARD_SHADOW,
  },
  hello: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  motivation: {
    fontSize: 14,
    color: "#6B7280",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    ...CARD_SHADOW,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressCenter: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
  },
  progressSub: {
    fontSize: 12,
    color: "#6B7280",
  },
  progressLineItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  progressLabel: {
    flex: 1,
    color: "#374151",
  },
  progressValue: {
    fontWeight: "700",
    color: "#111827",
  },
  quickRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  quick: {
    flex: 1,
    backgroundColor: "#fff",
    marginHorizontal: 6,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    ...CARD_SHADOW,
  },
  quickText: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
  },
  resultRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  resultText: {
    flex: 1,
    marginLeft: 8,
    color: "#111827",
  },
  resultDeltaUp: {
    fontWeight: "700",
    color: "#10B981",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E7EB",
    marginVertical: 8,
  },
  objectiveRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  objectiveText: {
    marginLeft: 8,
    color: "#111827",
  },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3B82F6",
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 4,
  },
  ctaText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 6,
  },
});
