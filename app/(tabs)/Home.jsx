import {SafeAreaProvider} from "react-native-safe-area-context";
import {Text, View} from "react-native";

export default function Home() {
    return (
        <View className={"mt-10 bg-amber-300"}>
            <Text className="text-6xl">Home</Text>
        </View>
    );
}
