// src/services/nasaApi.js
import axios from "axios";

const API_KEY = "xYMwUOgMv3sa0N5DCbTbsNSmnBXTmTKO1RgOBHRv";

const api = axios.create({
    baseURL: "https://api.nasa.gov/"
});

export const getApod = async () => {
    const res = await api.get("planetary/apod", {
        params: { api_key: API_KEY }
    });
    return res.data;
};

export const getMarsPhotos = async () => {
    const res = await api.get(
        "mars-photos/api/v1/rovers/curiosity/photos",
        {
            params: {
                sol: 1000,
                api_key: API_KEY
            }
        }
    );
    return res.data.photos;
};