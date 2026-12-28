import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

export default function CardExample() {
  return (
    <View style={styles.card}>
      <Image
        source={require('../img/me.png')}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.title}>นายล้อมพงษ์ สระทองมี</Text>
        <Text style={styles.description}>รหัสนักศึกษา : 68319010009</Text>
        <Text style={styles.description}>สาขาวิชา : เทคโนโลยีสารสนเทศ</Text>

        <Text style={styles.title}>ความสามารถพิเศษ</Text>
        <Text style={styles.description}>1. สามารถเลือกเล่น Rov ได้ทุกเล่น</Text>
        <Text style={styles.description}>2. สามารถหลับได้ด้วยเวลาเพียง 2 วินาที</Text>
        <Text style={styles.description}>3. สามารถเล่นเกมเกิน 12 ชั่วโมง</Text>

        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <Text style={styles.buttonText}>ติดต่อ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  content: {
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#63676eff',
  },
  button: {
    marginTop: 8,
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
