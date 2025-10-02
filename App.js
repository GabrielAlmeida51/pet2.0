import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

import ListaPetsScreen from './screens/ListaPetsScreen';
import DetalhesPetScreen from './screens/DetalhesPetScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator
        initialRouteName="ListaPets"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2c3e50',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="ListaPets"
          component={ListaPetsScreen}
          options={{
            headerShown: false, // Esconde o header na tela de lista
          }}
        />
        <Stack.Screen
          name="DetalhesPet"
          component={DetalhesPetScreen}
          options={({ route }) => ({
            title: route.params.pet.nome,
            headerShown: false, // Esconde o header na tela de detalhes (usando botão customizado)
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
