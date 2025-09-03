import { Text, View, StyleSheet, Image } from "react-native";
import ThemedView from "../components/ThemedView";
import ThemedText from "../components/ThemedText";


export default function Hobby() {
    return (
         <ThemedView style={styles.container}>
        {/* <View style={styles.container}> */}
            <View style={styles.myInfo}>
                <ThemedText>Назва хоббі</ThemedText>
                <ThemedText>Опис</ThemedText>
                <Image
                    source={require('../assets/img1.jpg')}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    myInfo: {
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        marginBottom: 15,
        textAlign: "center",
    },
    image: {
        width: 250,
        height: 250,
        borderRadius: 10,
    },
});

