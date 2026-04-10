import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function MensajeScreen(){
    return(
        <View style={styles.content}>
            <Text style= {styles.text}> Esta es la nueva pagina de aplicación</Text>
            <Button color={'#41dbdbc9'} title="Volver" onPress={()=> router.back()}
                />
        </View>
    );
}

const styles= StyleSheet.create({
    content:{
        flex:1,
        justifyContent: 'center'
    },

    text:{
        fontSize:20,
        textAlign: 'center',
        color: '#0c0c0c',
    },
})