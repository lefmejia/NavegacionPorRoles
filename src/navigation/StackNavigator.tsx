import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabNavigator from "./TabsNavigator";
import LoginScreen from "../screens/LoginScreen";

//1. declarar tipado para pantallas y sus parametros
export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
};

//2. crear el stack navigator el cual va a manejar la navegacion
const Stack = createNativeStackNavigator<RootStackParamList>();

//3. utilizar el stack 
export default function StackNavigator() {
  
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: true,
       }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: "Login" }}
      />
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}