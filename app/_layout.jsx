import { Stack, Link, usePathname } from "expo-router";
import { View, StyleSheet, Text, useColorScheme } from "react-native";
import ThemedView from "../components/ThemedView";


const RootLayout = () => {
    const pathname = usePathname();
    const currentPage = pathname.replace("/", "");
    const colorScheme = useColorScheme();

    return (
       // <View style={styles.container}>
        <ThemedView style={styles.container}>
            <View style={styles.header}>
                <Link href="/" style={styles.link}>Головна</Link>
                <Link href="/about" style={styles.link}>Про мене</Link>
                {currentPage === "about" && (
                    <Link href="/hobby" style={styles.link}>Моє захоплення</Link>
                )}
            </View>

            <View style={styles.content}>
                <Stack screenOptions={{ headerShown: false }}>
                </Stack>
            </View>
        </ThemedView>
    );
};

export default RootLayout;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        top: 30,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        height: 90,
        backgroundColor: "#5aaacfff",
    },
    link: {
        top: -15,
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    content: {
        flex: 1,
    },
});
