import { StyleSheet, Text, TouchableOpacity } from "react-native";

type SimpleTouchableaButtonProps={
    title: string;
    onPress: () =>void;
};

export default function SimpleTouchableaButtonProps({title, onPress}:
    SimpleTouchableaButtonProps){
        return(
            <TouchableOpacity onPress={onPress}
            style={styles.button}
            >
                <Text style={styles.text}>{title}</Text>

            </TouchableOpacity>
        )
}

const styles =StyleSheet.create({
    button:{
        marginTop: 12,
        backgroundColor: "#dd143c44",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
    },

    text:{
        color: "#f1f5f1",
        fontSize:16,
        fontWeight: "600",
    }
});