// src/screens/HomeScreen.js
import { useEffect, useState } from "react";
import { ScrollView, Text, Image, ActivityIndicator } from "react-native";
import { getApod } from "../services/api";

export default function HomeScreen() {
    const [data, setData] = useState(null);

    useEffect(() => {
        getApod().then(setData);
    }, []);

    if (!data) return <ActivityIndicator size="large" color="#fff" />;

    return (
        <ScrollView style={{ flex: 1, backgroundColor: "#000" }}>
            <Text style={{ color: "#fff", fontSize: 22, textAlign: "center", margin: 10 }}>
                {data.title}
            </Text>

            <Image
                source={{ uri: data.url }}
                style={{ width: "100%", height: 300 }}
            />

            <Text style={{ color: "#ccc", padding: 10 }}>
                {data.explanation}
            </Text>
        </ScrollView>
    );
}