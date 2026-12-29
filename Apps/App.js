import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [vehicle, setVehicle] = useState('سيارة');
  const [payment, setPayment] = useState('نقداً');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const requestRide = () => {
    if (!from.trim() || !to.trim()) {
      Alert.alert('تنبيه', 'أدخل موقع الانطلاق والوجهة');
      return;
    }

    Alert.alert(
      'الوضاح',
      `تم تجهيز طلبك للمعاينة\nالمركبة: ${vehicle}\nمن: ${from}\nإلى: ${to}\nالدفع: ${payment}`
    );
  };

  return (
    <ScrollView style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.logo}>الوضاح</Text>
        <Text style={styles.subtitle}>للنقل والمشاوير</Text>
        <Text style={styles.city}>عطبرة - السودان</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcome}>أهلاً بك 👋</Text>
        <Text style={styles.heading}>إلى أين تريد الذهاب؟</Text>

        <Text style={styles.label}>موقع الانطلاق</Text>
        <TextInput
          style={styles.input}
          placeholder="أدخل موقعك الحالي"
          value={from}
          onChangeText={setFrom}
        />

        <Text style={styles.label}>الوجهة</Text>
        <TextInput
          style={styles.input}
          placeholder="إلى أين تريد الذهاب؟"
          value={to}
          onChangeText={setTo}
        />

        <Text style={styles.heading}>اختر نوع المركبة</Text>

        <View style={styles.options}>
          {['سيارة', 'ركشة'].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                vehicle === item && styles.selected,
              ]}
              onPress={() => setVehicle(item)}
            >
              <Text style={styles.optionEmoji}>
                {item === 'سيارة' ? '🚕' : '🛺'}
              </Text>
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.heading}>طريقة الدفع</Text>

        <View style={styles.options}>
          {['نقداً', 'بنكك'].map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                payment === item && styles.selected,
              ]}
              onPress={() => setPayment(item)}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={requestRide}
        >
          <Text style={styles.buttonText}>اطلب مشوارك الآن</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          الوضاح.. رحلتك تبدأ من هنا ❤️
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    backgroundColor: '#126B45',
    paddingTop: 65,
    paddingBottom: 35,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 20,
    color: '#FFFFFF',
    marginTop: 5,
  },
  city: {
    color: '#D8F5E5',
    marginTop: 12,
  },
  content: {
    padding: 22,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#126B45',
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
    color: '#222222',
  },
  label: {
    fontSize: 15,
    marginBottom: 8,
    color: '#444444',
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 15,
    textAlign: 'right',
  },
  options: {
    flexDirection: 'row',
    gap: 12,
  },
  option: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  selected: {
    borderColor: '#126B45',
    backgroundColor: '#E5F4EC',
    borderWidth: 2,
  },
  optionEmoji: {
    fontSize: 30,
  },
  optionText: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 5,
    color: '#222222',
  },
  button: {
    backgroundColor: '#126B45',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 30,
    color: '#777777',
  },
});
