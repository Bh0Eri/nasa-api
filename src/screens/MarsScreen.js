// src/screens/MarsScreen.js
import { useEffect, useState } from "react";
import { FlatList, Image, ActivityIndicator } from "react-native";
import { getMarsPhotos } from "../services/api";

export default function MarsScreen() {
    const [photos, setPhotos] = useState([]);

    useEffect(() => {
        getMarsPhotos().then(setPhotos);
    }, []);

    if (!photos.length) return <ActivityIndicator size="large" color="#fff" />;

    return (
        <FlatList
            style={{ backgroundColor: "#000" }}
            data={photos.slice(0, 20)}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            renderItem={({ item }) => (
                <Image
                    source={{ uri: item.img_src }}
                    style={{ width: "50%", height: 150 }}
                />
            )}
        />
    );
}