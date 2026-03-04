// app/_layout.jsx
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import "../global.css"; // Ensure path points to your css file

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            {/* The Slot or Stack component renders the current child route */}
            <Stack screenOptions={{ headerShown: false }} />
        </SafeAreaProvider>
    );
}
