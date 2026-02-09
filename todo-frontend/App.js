import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as SecureStore from 'expo-secure-store';

// Importation de tes vues
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import TodoScreen from './screens/TodoScreen';

const Stack = createStackNavigator();

export default function App() {
  const [userToken, setUserToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      const token = await SecureStore.getItemAsync('userToken');
      setUserToken(token);
      setIsLoading(false);
    };
    checkToken();
  }, []);

  if (isLoading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        {userToken == null ? (
          // --- SI NON CONNECTÉ : L'utilisateur peut choisir entre les deux ---
          <>
            <Stack.Screen name="Login" options={{ title: 'Se connecter' }}>
              {props => <LoginScreen {...props} onLogin={(token) => setUserToken(token)} />}
            </Stack.Screen>
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ title: 'Créer un compte' }}
            />
          </>
        ) : (
          // --- SI CONNECTÉ : Accès direct aux tâches ---
          <Stack.Screen name="MesTaches" options={{ title: 'Ma Todo List' }}>
            {props => <TodoScreen {...props} onLogout={() => setUserToken(null)} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
