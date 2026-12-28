import { ActivityIndicator, FlatList, StyleSheet, Text, View, TextInput } from "react-native";
import { useEffect, useState } from "react";
import { Student } from "@/types";
import { STUDENT_API_URL } from "@/config";

export default function student_api() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const loadStudents = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      const res = await fetch(STUDENT_API_URL + "?search=" + encodeURIComponent(search));
      const data = await res.json();
      setStudents(data);
      setError("");
    } catch (err) {
      setError("Fail to load students");
    } finally {
      setLoading(false);
      setRefreshing(false);
    } 
  };

  const onRefresh = () => {
    loadStudents(true);
  };

  useEffect(() => {
    loadStudents();
  }, [search]);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <TextInput
            style={styles.searchInput}
            placeholder="ค้นหาชื่อนักศึกษา..."
            value={search}
            onChangeText={setSearch}
            />
          <Text style={styles.count}>
            พบ {students.length} คน
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.body}>
            <Text style={styles.h1}>ID : {item.id}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.age}>อายุ : {item.age}</Text>
            <Text style={styles.major}>สาขา : {item.major}</Text>
          </View>
        </View>
      )}
    />
  );
}


const styles = StyleSheet.create({
  list: {
    padding: 16,
    gap: 14,
    backgroundColor: "#f1f5f9",
    flexGrow: 1,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  body: {
    padding: 18,
    gap: 8,
  },
  h1: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2563eb",
    backgroundColor: "#dbeafe",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: "hidden",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0f172a",
    marginTop: 4,
  },
  age: {
    fontSize: 15,
    fontWeight: "500",
    color: "#475569",
  },
  major: {
    fontSize: 15,
    fontWeight: "500",
    color: "#04860f",
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#dbeafe",
    color: "#1d4ed8",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 12,
    fontWeight: "600",
  },
  meal: {
    color: "#64748b",
  },
  error: {
    margin: 24,
    color: "#dc2626",
    fontSize: 16,
    textAlign: "center",
  },
  header: {
    gap: 12,
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  count: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2563eb",
  },
  emptyText: {
    textAlign: "center",
    color: "#64748b",
    fontSize: 16,
    padding: 30,
  },
});
