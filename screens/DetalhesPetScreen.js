import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert
} from 'react-native';

export default function DetalhesPetScreen({ route, navigation }) {
  const { pet } = route.params;

  const handleAdoption = () => {
    Alert.alert(
      'Interesse em Adoção! 🎉',
      `Obrigado por se interessar em adotar ${pet.nome}! Em breve entraremos em contato.`,
      [{ text: 'OK', style: 'default' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagem do Pet */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: pet.foto }} style={styles.petImage} />
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
        </View>

        {/* Informações Básicas */}
        <View style={styles.infoContainer}>
          <Text style={styles.petName}>{pet.nome}</Text>
          <Text style={styles.petBreed}>{pet.raca}</Text>
          
          <View style={styles.basicInfoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Idade</Text>
              <Text style={styles.infoValue}>{pet.idade}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Sexo</Text>
              <Text style={styles.infoValue}>{pet.sexo}</Text>
            </View>
          </View>

          {/* História */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📖 História</Text>
            <Text style={styles.historia}>{pet.historia}</Text>
          </View>

          {/* Características */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⭐ Características</Text>
            <View style={styles.caracteristicasContainer}>
              {pet.caracteristicas.map((caracteristica, index) => (
                <View key={index} style={styles.caracteristicaTag}>
                  <Text style={styles.caracteristicaText}>{caracteristica}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Botão de Adoção */}
          <TouchableOpacity style={styles.adoptButton} onPress={handleAdoption}>
            <Text style={styles.adoptButtonText}>❤️ Quero Adotar {pet.nome}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  imageContainer: {
    position: 'relative',
  },
  petImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  backButtonText: {
    fontSize: 20,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  infoContainer: {
    padding: 20,
  },
  petName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  petBreed: {
    fontSize: 18,
    color: '#e74c3c',
    marginBottom: 20,
  },
  basicInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  historia: {
    fontSize: 16,
    lineHeight: 24,
    color: '#495057',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  caracteristicasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  caracteristicaTag: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2196f3',
  },
  caracteristicaText: {
    color: '#1976d2',
    fontSize: 14,
    fontWeight: '500',
  },
  adoptButton: {
    backgroundColor: '#28a745',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  adoptButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
