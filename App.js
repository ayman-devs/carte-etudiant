import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* --- En-tête : logo + nom de l'école --- */}
      <View style={styles.header}>
        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      {/* --- Carte Étudiant --- */}
      <View style={styles.card}>
        {/* Photo de l’étudiant */}
        <Image
          source={require('./assets/avatar.jpg')} // ← mets ta photo ici
          style={styles.avatar}
        />

        {/* Informations */}
        <View style={styles.info}>
          <Text style={styles.label}>
            Nom : <Text style={styles.value}>LAFNOUNE</Text>
          </Text>
          <Text style={styles.label}>
            Prénom : <Text style={styles.value}>AYMAN</Text>
          </Text>
          <Text style={styles.label}>
            Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
          </Text>
          <Text style={styles.label}>
            ID Étudiant : <Text style={styles.value}>C-2025-000012</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8eefc',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 80,
    height: 80,
    marginRight: 15,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    width: '90%',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5, // pour Android
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#1f2937',
  },
  info: {
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
