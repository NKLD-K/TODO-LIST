import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = "http://192.168.1.48:8000/api/";

export default function LoginScreen({ navigation, onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        try {
            const res = await axios.post(API_URL + 'login', { email, password });
            // Sauvegarde du token et du nom de la personne
            await SecureStore.setItemAsync('userToken', res.data.token);
            await SecureStore.setItemAsync('userName', res.data.personne.nom);
            onLogin(res.data.token);
        } catch (e) {
            console.log("Erreur Laravel :", e.response?.data);
            Alert.alert("Erreur", "Email ou mot de passe incorrect");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Connexion</Text>
            <TextInput
                placeholder="Email"
                style={styles.input}
                onChangeText={setEmail}
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Mot de passe"
                style={styles.input}
                secureTextEntry
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>SE CONNECTER</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.link}>
                <Text style={styles.linkText}>Pas de compte ? Créer un profil Personne</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: '#fff' },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#333' },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 15, marginBottom: 15, borderRadius: 10, fontSize: 16 },
    button: { backgroundColor: '#2196F3', padding: 15, borderRadius: 10, marginTop: 10 },
    buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
    link: { marginTop: 20 },
    linkText: { color: '#2196F3', textAlign: 'center', fontSize: 14 }
});
