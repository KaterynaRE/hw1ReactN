import { View, StyleSheet } from "react-native";
import ThemedText from "../components/ThemedText";
import ThemedView from "../components/ThemedView";


export default function Index() {
    return (
            //<View style={styles.container}>
            <ThemedView style={styles.container}>
                <ThemedText style={styles.themed} title={true}>Головна</ThemedText>
            </ThemedView>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    link: {
        marginTop: 20,
        fontSize: 20,
        backgroundColor: "#5aaacfff"
    },
    themed: {
        position: "absolute",
        top: 30,

    }

});

