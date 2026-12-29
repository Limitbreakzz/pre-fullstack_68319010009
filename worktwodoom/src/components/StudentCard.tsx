import { Student } from '@/types'
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

type StudentCardProps = {
  student: Student;
};

export default function StudentCard( props : StudentCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {props.student.name.charAt(0)}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{props.student.name}</Text>
        <Text>อายุ: {props.student.age} ปี</Text>
        <Text>สาขา: {props.student.major}</Text>
      </View>
    </View>
  );
};

  const styles = StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      backgroundColor: "#fff",
      borderRadius: 14,
      padding: 14,
      elevation: 2,
    },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: "#2563eb",
      justifyContent: "center",
      alignItems: "center",
    },
    avatarText: { 
      color: "#fff", 
      fontSize: 28, 
      fontWeight: "bold" 
    },
    info: { 
      flex: 1 
    },
    name: { 
      fontSize: 18, 
      fontWeight: "bold" 
    },
    detail: { 
      color: "#64748b" 
    },
  });