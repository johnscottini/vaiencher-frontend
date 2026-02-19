import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/Colors';

export default function PerfilScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileIcon}>
          <Ionicons name="person" size={60} color={COLORS.secondary} />
        </View>
        <Text style={styles.headerText}>Meu Perfil</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Configurações</Text>
          <Text style={styles.cardText}>Personalize suas preferências e notificações.</Text>
        </View>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sobre o App</Text>
          <Text style={styles.cardText}>Informações sobre a aplicação e desenvolvedores.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.primary,
    marginBottom: 20,
  },
  profileIcon: {
    backgroundColor: COLORS.accent,
    borderRadius: 50,
    padding: 20,
    marginBottom: 15,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.secondary,
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: COLORS.accent,
    lineHeight: 20,
  },
});