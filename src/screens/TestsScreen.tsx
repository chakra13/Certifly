import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// --- données fictives ---
const tests = [
  { id: "tcf", title: "Test de Connaissance du Français (TCF)" },
  { id: "tef", title: "Test d’Évaluation de Français (TEF)" },
  { id: "ielts", title: "IELTS (British Council)" },
];

const sections = [
  { id: "expression_orale", title: "Expression Orale", icon: "mic" },
  { id: "comprehension_orale", title: "Compréhension Orale", icon: "headset" },
  { id: "comprehension_ecrite", title: "Compréhension Écrite", icon: "book" },
  { id: "expression_ecrite", title: "Expression Écrite", icon: "pencil" },
];

// --- exemples / données fictives ---
const data: Record<string, any[]> = {
  expression_orale: [
    { id: 1, question: "Présentez-vous en 30 secondes." },
    { id: 2, question: "Décrivez votre ville natale." },
  ],
  comprehension_orale: [
    {
      id: 1,
      audio: "🎧 [Extrait audio fictif : Bonjour, comment allez-vous ?]",
      options: ["Bonjour, comment ça va ?", "Bonsoir, comment allez-vous ?", "Salut, tu vas bien ?"],
      answer: 0,
    },
    {
      id: 2,
      audio: "🎧 [Extrait audio fictif : Je voudrais un café s'il vous plaît.]",
      options: ["Il veut du thé.", "Il veut un café.", "Il commande un dessert."],
      answer: 1,
    },
  ],
  comprehension_ecrite: [
    {
      id: 1,
      text: "Texte : Marie aime lire des romans pendant le week-end.",
      question: "Que fait Marie le week-end ?",
      options: ["Elle fait du sport", "Elle lit des romans", "Elle cuisine"],
      answer: 1,
    },
    {
      id: 2,
      text: "Texte : Paul travaille dans une école comme professeur.",
      question: "Quel est le métier de Paul ?",
      options: ["Médecin", "Professeur", "Étudiant"],
      answer: 1,
    },
  ],
  expression_ecrite: [
    { id: 1, question: "Rédigez un court texte (80 mots) sur votre dernier voyage." },
    { id: 2, question: "Expliquez pourquoi vous voulez étudier/travailler au Canada." },
  ],
};

export default function TestsScreen() {
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [currentSection, setCurrentSection] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [writtenAnswer, setWrittenAnswer] = useState<string>("");

  const section = sections[currentSection];
  const questions = data[section.id];
  const question = questions[currentQuestion];

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      setCurrentQuestion(0);
      setWrittenAnswer("");
    } else {
      alert("🎉 Test terminé !");
      setSelectedTest(null);
      setCurrentSection(0);
      setCurrentQuestion(0);
      setWrittenAnswer("");
    }
  };

  // --- Écran de choix du test ---
  if (!selectedTest) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Choisissez un test :</Text>
        <FlatList
          data={tests}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.testCard}
              onPress={() => setSelectedTest(item.id)}
            >
              <Ionicons name="document-text" size={24} color="#3B82F6" />
              <Text style={styles.testTitle}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

  // --- Affichage spécifique par section ---
  const renderSection = () => {
    switch (section.id) {
      case "expression_orale":
        return (
          <View style={styles.questionBox}>
            <Text style={styles.question}>{question.question}</Text>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="mic" size={20} color="#fff" />
              <Text style={styles.actionText}>Répondre oralement</Text>
            </TouchableOpacity>
          </View>
        );

      case "comprehension_orale":
        return (
          <View style={styles.questionBox}>
            <Text style={styles.audio}>{question.audio}</Text>
            {question.options.map((opt: string, i: number) => (
              <TouchableOpacity key={i} style={styles.option}>
                <Ionicons name="radio-button-off" size={18} color="#3B82F6" />
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );

      case "comprehension_ecrite":
        return (
          <View style={styles.questionBox}>
            <Text style={styles.textBlock}>{question.text}</Text>
            <Text style={styles.question}>{question.question}</Text>
            {question.options.map((opt: string, i: number) => (
              <TouchableOpacity key={i} style={styles.option}>
                <Ionicons name="square-outline" size={18} color="#3B82F6" />
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        );

      case "expression_ecrite":
        return (
          <View style={styles.questionBox}>
            <Text style={styles.question}>{question.question}</Text>
            <TextInput
              style={styles.textInput}
              multiline
              placeholder="Écrivez votre réponse ici..."
              value={writtenAnswer}
              onChangeText={setWrittenAnswer}
            />
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>
        {section.title} ({currentQuestion + 1}/{questions.length})
      </Text>
      {renderSection()}

      <View style={styles.navigation}>
        <TouchableOpacity
          style={[styles.navButton, currentQuestion === 0 && styles.navDisabled]}
          disabled={currentQuestion === 0}
          onPress={() => setCurrentQuestion(currentQuestion - 1)}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
          <Text style={styles.navText}>Précédent</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navButton} onPress={handleNext}>
          <Text style={styles.navText}>
            {currentSection === sections.length - 1 && currentQuestion === questions.length - 1
              ? "Terminer"
              : "Suivant"}
          </Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6", padding: 16 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 20 },
  testCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  testTitle: { marginLeft: 12, fontSize: 16, fontWeight: "600" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 16 },
  questionBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 20,
  },
  question: { fontSize: 16, color: "#111827", marginBottom: 12 },
  audio: { fontSize: 15, marginBottom: 12, color: "#374151" },
  textBlock: { fontSize: 14, marginBottom: 12, color: "#4B5563" },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  optionText: { marginLeft: 8, fontSize: 14 },
  textInput: {
    minHeight: 100,
    backgroundColor: "#F9FAFB",
    padding: 12,
    borderRadius: 8,
    textAlignVertical: "top",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3B82F6",
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    justifyContent: "center",
  },
  actionText: { color: "#fff", fontWeight: "600", marginLeft: 6 },
  navigation: { flexDirection: "row", justifyContent: "space-between" },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3B82F6",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  navDisabled: { backgroundColor: "#9CA3AF" },
  navText: { color: "#fff", fontWeight: "600", marginHorizontal: 6 },
});
