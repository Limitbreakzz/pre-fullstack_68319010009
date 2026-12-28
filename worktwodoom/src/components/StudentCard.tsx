import { Student } from '@/types'
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

type StudentCardProps = {
    student: Student;
};

export default function StudentCard({ student }: StudentCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{student.name}</Text>
      <Text style={styles.list}>
        อายุ {student.age} ปี  {student.major}
      </Text> 
    </View>
  )
}

const styles = StyleSheet.create({
  list: { 
    padding: 16,
    gap: 12 
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  name: { 
    fontSize: 18,
     fontWeight: "bold",
      color: "#2563eb"
  },
})