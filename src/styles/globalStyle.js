import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0b0f1a', // fundo espacial
        paddingTop: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#ffffff',
        marginBottom: 10,
        letterSpacing: 1,
    },

    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        color: '#aaa',
        marginBottom: 15,
    },

    image: {
        width: '90%',
        height: 250,
        alignSelf: 'center',
        borderRadius: 15,
        marginVertical: 10,
    },

    text: {
        color: '#ccc',
        fontSize: 14,
        lineHeight: 20,
        paddingHorizontal: 20,
        textAlign: 'justify',
    },

    list: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 10,
        padding: 10,
    },

    card: {
        width: '45%',
        backgroundColor: '#111827',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 10,
        elevation: 5, // sombra Android
    },

    cardImage: {
        width: '100%',
        height: 120,
    },

    input: {
        height: 45,
        backgroundColor: '#1f2937',
        borderRadius: 10,
        paddingHorizontal: 15,
        marginHorizontal: 20,
        marginVertical: 10,
        color: '#fff',
    },

    button: {
        backgroundColor: '#2563eb',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginHorizontal: 20,
        marginTop: 10,
    },

    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },

    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});