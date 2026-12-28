import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>الوضاح</Text>
      <Text style={styles.subtitle}>للنقل والمشاوير</Text>
      <Text style={styles.description}>
        رحلتك تبدأ من هنا
      </Text>
      <Text style={styles.city}>عطبرة - السودان</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#126B45',
  },
  subtitle: {
    fontSize: 22,
    color: '#222222',
    marginTop: 10,
  },
  description: {
    fontSize: 20,
    color: '#555555',
    marginTop: 35,
  },
  city: {
    fontSize: 16,
    color: '#126B45',
    marginTop: 15,
  },
});
