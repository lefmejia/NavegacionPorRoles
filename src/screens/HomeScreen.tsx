import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useAuth } from "../contexts/AuthContext";
import { navigationRef } from "../navigation/NavigationService";
import CustomButton from "../components/CustomButton";

type RoutinePreviewProps = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  productIds: string[];
};


export default function HomeScreen() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    if (navigationRef.isReady()) {
      navigationRef.reset({
        index: 0,
        routes: [{ name: "Login" }],
      });
    }
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Bienvenido a Home</Text>
      <CustomButton title="Log out" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems: "center",
        justifyContent: "center"
    },
    text:{
        paddingTop:10,
        paddingBottom:10
    }
})