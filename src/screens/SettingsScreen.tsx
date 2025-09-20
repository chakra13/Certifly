import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function SettingsScreen() {
  const navigation = useNavigation();

  const RowItem = ({ icon, label, route }: { icon: keyof typeof Ionicons.glyphMap; label: string; route: string }) => (
    <TouchableOpacity style={styles.row} onPress={() => navigation.navigate(route as never)}>
      <Ionicons name={icon} size={22} color="#007AFF" style={styles.rowIcon} />
      <Text style={styles.rowLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={20} color="#999" style={styles.rowArrow} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Profil en haut */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={styles.profileImage}
        />
        <View>
          <Text style={styles.username}>John Doe</Text>
          <Text style={styles.email}>johndoe@email.com</Text>
        </View>
      </View>

      {/* Bloc 1 */}
      <View style={styles.block}>
        <RowItem icon="person" label="Compte" route="Account" />
        <RowItem icon="lock-closed" label="Confidentialité" route="Confidentiality" />
        <RowItem icon="notifications" label="Notifications" route="Notifications" />
      </View>

      {/* Bloc 2 */}
      <View style={styles.block}>
        <RowItem icon="shield-checkmark" label="Sécurité" route="Security" />
        <RowItem icon="card" label="Paiements" route="Payments" />
        <RowItem icon="megaphone" label="Publicités" route="Ads" />
      </View>

      {/* Bloc 3 */}
      <View style={styles.block}>
        <RowItem icon="help-circle" label="Aide" route="Help" />
        <RowItem icon="people" label="Inviter des amis" route="InviteFriends" />
        <RowItem icon="information-circle" label="À propos" route="About" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 15,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  username: {
    fontSize: 18,
    fontWeight: "600",
  },
  email: {
    fontSize: 14,
    color: "#666",
  },
  block: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  rowIcon: {
    marginRight: 12,
  },
  rowLabel: {
    fontSize: 16,
    flex: 1,
  },
  rowArrow: {
    marginLeft: "auto",
  },
});
