import { FlatList, StyleSheet } from "react-native";
import StudentCard from "@/components/StudentCard";
import { students } from "@/data";

const IdCard = () => {
  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => <StudentCard student={item} />}
    />
  );
};

const styles = StyleSheet.create({
  list: { 
    padding: 16, 
    gap: 12 
  },
});

export default IdCard;
