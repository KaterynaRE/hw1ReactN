import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";


export default function About() {
    return (
        <View style={styles.container}>
            <View style={styles.myInfo}>
                <Text>Про мене</Text>
                <Text>тут має бути номер Телефону</Text>
                <Text>тут має бути Адреса</Text>
            </View>
        </View>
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

