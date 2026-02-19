import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/Colors';

export default function MapaScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="map" size={40} color={COLORS.primary} />
        <Text style={styles.headerText}>Mapa Interativo</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.mapPlaceholder}>
          <Ionicons name="location" size={60} color={COLORS.light} />
          <Text style={styles.placeholderText}>Mapa será integrado aqui</Text>
        </View>
      </View>
    </View>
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
    backgroundColor: COLORS.tertiary,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 10,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mapPlaceholder: {
    backgroundColor: 'white',
    padding: 40,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    borderWidth: 2,
    borderColor: COLORS.light,
  },
  placeholderText: {
    fontSize: 16,
    color: COLORS.accent,
    marginTop: 15,
    fontWeight: 'bold',
  },
});