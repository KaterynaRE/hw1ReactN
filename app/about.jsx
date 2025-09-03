import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";


export default function About() {
    return (
        //<View style={styles.container}>
        <ThemedView style={styles.container}>
            <View style={styles.myInfo}>
                <ThemedText>Про мене</ThemedText>
                <ThemedText>тут має бути номер Телефону</ThemedText>
                <ThemedText>тут має бути Адреса</ThemedText>
                <Link href="/education" style={styles.link}>Освіта</Link>
                {/* <Text>Про мене</Text>
                <Text>тут має бути номер Телефону</Text>
                <Text>тут має бути Адреса</Text>
                <Link href="/education" style={styles.link}>Освіта</Link> */}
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
        color: "#5035c7ff",
        fontSize: 16,
        fontWeight: "bold",
    },
});

