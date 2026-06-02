import { View, Text, StyleSheet, Switch } from "react-native";

export default function SettingsScreen() {

  const handleLogout = () => {
  };

  return (
    <View>
      <Text>Bienvenido a settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "gray",
    padding: 14,
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  currentValue: {
    fontSize: 13,
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 8,
  },
});