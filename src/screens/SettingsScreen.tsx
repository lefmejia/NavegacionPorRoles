import { View, Text, StyleSheet, Switch } from "react-native";

export default function SettingsScreen() {

  const handleLogout = () => {
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Estas en settings</Text>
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