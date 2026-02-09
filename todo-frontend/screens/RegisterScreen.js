import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const API_URL = "http://192.168.1.48:8000/api/";

export default function RegisterScreen({ navigation }) {
    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = async () => {
        try {
            const resp = await axios.post(API_URL + "register", { nom, email, password });
            Alert.alert("Succès", "Compte Personne créé ! Connectez-vous maintenant.");
            console.log(resp.data);

            navigation.navigate('Login');
        } catch (e) {
            //console.log("Erreur Laravel :", e.response?.data);
            Alert.alert("Erreur", "Impossible de créer le compte. Vérifiez vos infos.");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Inscription</Text>
            <TextInput
                placeholder="Nom complet"
                style={styles.input}
                onChangeText={setNom}
            />
            <TextInput
                placeholder="Email"
                style={styles.input}
                onChangeText={setEmail}
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Mot de passe (min 6 car.)"
                style={styles.input}
                secureTextEntry
                onChangeText={setPassword}
            />

            <TouchableOpacity style={[styles.button, { backgroundColor: '#4CAF50' }]} onPress={handleRegister}>
                <Text style={styles.buttonText}>S'ENREGISTRER</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.link}>
                <Text style={styles.linkText}>Déjà inscrit ? Connectez-vous</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 25, backgroundColor: '#fff' },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#333' },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 15, marginBottom: 15, borderRadius: 10, fontSize: 16 },
    button: { padding: 15, borderRadius: 10, marginTop: 10 },
    buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
    link: { marginTop: 20 },
    linkText: { color: '#555', textAlign: 'center', fontSize: 14 }
});
