import React, { useState, useEffect } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, FlatList,
    StyleSheet, Modal, ActivityIndicator, Alert
} from 'react-native';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Ionicons } from '@expo/vector-icons'; // Inclus avec Expo

const API_URL = "http://192.168.1.48:8000/api/";

export default function TodoScreen({ onLogout }) {
    const [tasks, setTasks] = useState([]);
    const [userName, setUserName] = useState('');
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [loading, setLoading] = useState(true);

    // États pour la modification (Modal)
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingTask, setEditingTask] = useState({ id: null, title: '' });

    useEffect(() => {
        fetchUserData();
        loadTasks();
    }, []);

    const fetchUserData = async () => {
        const name = await SecureStore.getItemAsync('userName');
        setUserName(name || 'Utilisateur');
    };

    const getAuthConfig = async () => {
        const token = await SecureStore.getItemAsync('userToken');
        return { headers: { Authorization: `Bearer ${token}` } };
    };

    const loadTasks = async () => {
        try {
            const token = await SecureStore.getItemAsync('userToken'); // Récupération du jeton

            const response = await axios.get(API_URL + 'tasks', {
                headers: {
                    Authorization: `Bearer ${token}`, // Envoi du jeton à Laravel
                    Accept: 'application/json'
                }
            });

            console.log("Mes tâches reçues :", response.data);
            setTasks(response.data); // Mise à jour de l'état
            setLoading(false)
        } catch (error) {
            console.error("Erreur d'affichage :", error.response?.status);
        }
    };


    const addTask = async () => {
        if (!newTaskTitle.trim()) return;

        try {
            const token = await SecureStore.getItemAsync('userToken'); // Récupère le token stocké au login

            const response = await axios.post(API_URL + 'tasks',
                { title: newTaskTitle },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            console.log("Tâche ajoutée !", response.data);
            setNewTaskTitle('');
            loadTasks();
        } catch (error) {
            console.log("Détail erreur ajout :", error.response?.data || error.message);
        }
    };

    const toggleComplete = async (task) => {
        try {
            const config = await getAuthConfig();
            await axios.put(`${API_URL}/${task.id}`, { completed: !task.completed }, config);
            loadTasks();
        } catch (e) {
            console.error(e);
        }
    };

    const deleteTask = async (id) => {
        try {
            const config = await getAuthConfig();
            await axios.delete(`${API_URL + 'tasks'}/${id}`, config);
            loadTasks();
        } catch (e) {
            console.error(e);
        }
    };

    const openEditModal = (task) => {
        setEditingTask({ id: task.id, title: task.title });
        setIsModalVisible(true);
    };

    const saveEdit = async () => {
        try {
            const config = await getAuthConfig();
            await axios.put(`${API_URL + 'tasks'}/${editingTask.id}`, { title: editingTask.title }, config);
            setIsModalVisible(false);
            loadTasks();
        } catch (e) {
            console.error(e);
        }
    };

    const handleLogout = async () => {
        await SecureStore.deleteItemAsync('userToken');
        await SecureStore.deleteItemAsync('userName');
        onLogout();
    };

    return (
        <View style={styles.container}>
            {/* HEADER : Bienvenue & Logout */}
            <View style={styles.header}>
                <Text style={styles.welcome}>Bonjour, {userName} 👋</Text>
                <TouchableOpacity onPress={handleLogout}>
                    <Ionicons name="log-out-outline" size={28} color="#FF4444" />
                </TouchableOpacity>
            </View>

            {/* INPUT : Ajouter tâche */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Nouvelle tâche..."
                    value={newTaskTitle}
                    onChangeText={setNewTaskTitle}
                />
                <TouchableOpacity style={styles.addButton} onPress={addTask}>
                    <Ionicons name="add" size={30} color="white" />
                </TouchableOpacity>
            </View>

            {/* LISTE : Tâches */}
            {loading ? (
                <ActivityIndicator size="large" color="#2196F3" />
            ) : (
                <FlatList
                    data={tasks}
                    keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.taskCard}>
                            {/* Vérifie que item.title existe, sinon affiche "Sans titre" */}
                            <Text style={styles.taskText}>{item.title || "Tâche sans nom"}</Text>

                            <View style={styles.actions}>
                                <TouchableOpacity onPress={() => openEditModal(item)} style={styles.iconBtn}>
                                    <Ionicons name="create-outline" size={22} color="#2196F3" />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => deleteTask(item.id)} style={styles.iconBtn}>
                                    <Ionicons name="trash-outline" size={22} color="#F44336" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                />
            )}

            {/* MODAL : Modification */}
            <Modal visible={isModalVisible} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Modifier la tâche</Text>
                        <TextInput
                            style={styles.modalInput}
                            value={editingTask.title}
                            onChangeText={(text) => setEditingTask({ ...editingTask, title: text })}
                        />
                        <View style={styles.modalButtons}>
                            <TouchableOpacity onPress={() => setIsModalVisible(false)} style={styles.cancelBtn}>
                                <Text style={{ color: '#555' }}>Annuler</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={saveEdit} style={styles.saveBtn}>
                                <Text style={{ color: 'white' }}>Enregistrer</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FA', paddingHorizontal: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 50, marginBottom: 20 },
    welcome: { fontSize: 22, fontWeight: 'bold', color: '#333' },
    inputContainer: { flexDirection: 'row', marginBottom: 25 },
    input: { flex: 1, backgroundColor: 'white', padding: 12, borderRadius: 10, elevation: 2 },
    addButton: { backgroundColor: '#2196F3', marginLeft: 10, padding: 10, borderRadius: 10, justifyContent: 'center' },
    taskCard: { flexDirection: 'row', backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 12, alignItems: 'center', elevation: 1 },
    taskInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    taskText: { fontSize: 16, marginLeft: 10, color: '#333' },
    completedText: { textDecorationLine: 'line-through', color: '#AAA' },
    actions: { flexDirection: 'row' },
    iconBtn: { marginLeft: 15 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
    modalContent: { backgroundColor: 'white', width: '85%', padding: 20, borderRadius: 15 },
    modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
    modalInput: { borderBottomWidth: 1, borderColor: '#DDD', marginBottom: 20, fontSize: 16, padding: 5 },
    modalButtons: { flexDirection: 'row', justifyContent: 'flex-end' },
    cancelBtn: { marginRight: 20, padding: 10 },
    saveBtn: { backgroundColor: '#2196F3', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 }
});
