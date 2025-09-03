import { Text, View, StyleSheet } from "react-native";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";


export default function Education() {
    return (
         <ThemedView style={styles.container}>
            <View style={styles.myInfo}>
                <ThemedText>Про освіту</ThemedText>
            </View>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    myInfo: {
        top: -250,
        justifyContent: "center",
        alignItems: "center",
    },
    link: {
        top: -15,
        color: "#1a1616ff",
        fontSize: 16,
        fontWeight: "bold",
    },
});

