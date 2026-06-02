import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

type RoutinePreviewProps = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  productIds: string[];
};


export default function HomeScreen() {

  return (
    <View>
      <Text>Bienvenido a Home Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  greeting: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  stat: {
    flex: 1,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "gray",
    padding: 12,
    alignItems: "center",
  },
  statNum: {
    fontSize: 22,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 11,
    marginTop: 2,
  },
  routineCard: {
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "gray",
    padding: 14,
    marginBottom: 8,
  },
  routineHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  routineTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  emptyText: {
    fontSize: 13,
    fontStyle: "italic",
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 6,
  },
  stepNum: {
    fontSize: 14,
    fontWeight: "700",
    width: 20,
  },
  stepContent: {
    flex: 1,
  },
  stepName: {
    fontSize: 14,
    fontWeight: "500",
  },
  stepCat: {
    fontSize: 11,
  },
});