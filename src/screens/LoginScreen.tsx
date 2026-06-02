import { View, Text, StyleSheet } from "react-native";
import CustomButton from "../components/CustomButton";
import { useState } from "react";

export default function LoginScreen({navigation}:any) {
    const [rol, setRol] = useState("common");
    
    const cambiarRol = () => {
        
    }

    const handleLogin = () => {
        try{

            navigation.navigate('MainTabs');

        }catch (error){
            console.log(error);
        }
    }

    return(
        <View style={styles.container}>
            <Text style={styles.text}> Tu rol es: </Text>

            <CustomButton title={"Cambiar rol"} 
            onPress={cambiarRol}/>

            
            <CustomButton title={"Ingresar"} 
            onPress={handleLogin}/>
        </View>

    )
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