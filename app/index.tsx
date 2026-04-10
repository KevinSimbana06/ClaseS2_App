import SimpleTouchableaButtonProps from "@/components/simple-touch-button";
import { router } from "expo-router";
import React from "react";
import { Alert, Button, Image, StyleSheet, Text, View } from "react-native";

const App =()=>{
  return(
  <View style={styles.container}>
    <Text style=  {styles.title}>Hola Mundo</Text>
    <Image source= {require("../assets/images/images.jpg")}
      style= {styles.image}
    />
    <Button 
      color ="#6666"
      title="Presioname"
      onPress ={() => Alert.alert("Hola EPN")}
    />

    <SimpleTouchableaButtonProps 
      title="Navegacion"
      onPress={()=> router.push("/mensaje")}
    />

    <SimpleTouchableaButtonProps
          title="Touch Reutilizable"
      onPress={()=> Alert.alert("Hola desde Touchable Opacity")}
    />
  </View>
  )
  
}

const styles=  StyleSheet.create({
    container: {flex:1, 
      justifyContent:'center',
      alignItems:'center', 
      backgroundColor:'cyan'
    },

    title: {fontSize:30},

    image:{
      height:300,
      width: 300
    },
});
export default App;