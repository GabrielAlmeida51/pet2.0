import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView
} from 'react-native';
import { petsData } from '../data/petsData';

export default function ListaPetsScreen({ navigation }) {
  const renderPetItem = ({ item }) => (
    <TouchableOpacity
      style={styles.petCard}
      onPress={() => navigation.navigate('DetalhesPet', { pet: item })}
    >
      <Image source={{ uri: item.foto }} style={styles.petImage} />
      <View style={styles.petInfo}>
        <Text style={styles.petName}>{item.nome}</Text>
        <Text style={styles.petBreed}>{item.raca}</Text>
        <Text style={styles.petAge}>{item.idade} • {item.sexo}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🐾 Pets para Adoção</Text>
        <Text style={styles.headerSubtitle}>Encontre seu novo melhor amigo</Text>
      </View>
      
      <FlatList
        data={petsData}
        renderItem={renderPetItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    marginTop: 5,
  },
  listContainer: {
    padding: 15,
  },
  petCard: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  petImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  petInfo: {
    padding: 12,
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  petBreed: {
    fontSize: 14,
    color: '#e74c3c',
    marginBottom: 4,
  },
  petAge: {
    fontSize: 12,
    color: '#6c757d',
  },
});
