import { Text, View, StyleSheet, Image } from "react-native";


export default function Hobby() {
    return (
        <View style={styles.container}>
            <View style={styles.myInfo}>
                <Text>Назва хоббі</Text>
                <Text>Опис</Text>
                <Image
                    source={require('../assets/img1.jpg')}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#f5f5f5",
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

