import StudentCard from '@/components/StudentCard';
import { Student } from '@/types'
import { FlatList, StyleSheet } from 'react-native'

const students: Student[] = [
    { id: 1, name: "สมชาย ใจดี", age: 17, major: "เทคโนโลยีสารสนเทศ" },
    { id: 2, name: "สมหญิง รักเรียน", age: 18, major: "เทคโนโลยีสารสนเทศ" },
    { id: 3, name: "สมศักดิ์ มานะ", age: 17, major: "ช่างอิเล็กทรอนิกส์" },
];

export default function StudentsProps() {
  return (
    <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <StudentCard student={item}/>}
    />
  )
}

const styles = StyleSheet.create({
    list: {
        padding: 16,
        gap: 12
    },
})