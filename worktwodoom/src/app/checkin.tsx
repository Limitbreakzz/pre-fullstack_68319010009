import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import StatusBadge from "@/components/StatusBadge";
import SummaryBar from "@/components/SummaryBar";
import { students as studentData } from "@/data";
import { AttendanceStudent } from "@/types";

const Checkin = () => {
  const [students, setStudents] = useState<AttendanceStudent[]>(
    studentData.map((s) => ({ ...s, present: false }))
  );
  const [search, setSearch] = useState("");

  const toggle = (id: number) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, present: !s.present } : s))
    );
  };

  const reset = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, present: false })));
  };

  const shown = students.filter((s) =>
    s.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const presentCount = students.filter((s) => s.present).length;
  const allPresent = students.length > 0 && presentCount === students.length;

  return (
    <View style={styles.container}>
      <SummaryBar present={presentCount} total={students.length} allPresent={allPresent} />
      <TextInput
        style={styles.input}
        placeholder="ค้นหาชื่อ"
        value={search}
        onChangeText={setSearch}
      />
      <Pressable style={styles.resetButton} onPress={reset}>
        <Text style={styles.resetText}>เริ่มเช็กใหม่</Text>
      </Pressable>
      <FlatList
        data={shown}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>ไม่พบนักศึกษา</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.nameBox}>
              <Text style={styles.name}>{item.name}</Text>
            </View>
            <Pressable onPress={() => toggle(item.id)}>
              <StatusBadge
                label={item.present ? "มา" : "ขาด"}
                color={item.present ? "#16a34a" : "#dc2626"}
              />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16, 
    gap: 12 
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
  },
  resetButton: {
    backgroundColor: "#f1f5f9",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  resetText: {
    color: "#334155",
    fontSize: 15,
    fontWeight: "bold",
  },
  list: { 
    gap: 8 
  },
  empty: { 
    textAlign: "center", 
    color: "#94a3b8", 
    marginTop: 24 
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    elevation: 1,
  },
  nameBox: { 
    flex: 1 
  },
  name: { 
    fontSize: 17 
  },
});

export default Checkin;
