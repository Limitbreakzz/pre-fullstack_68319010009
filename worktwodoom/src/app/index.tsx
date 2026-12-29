import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/profile" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Profile</Text>
        </Pressable>
      </Link>
      <Link href="/students" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Students</Text>
        </Pressable>
      </Link>
      <Link href="/tasks" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Tasks</Text>
        </Pressable>
      </Link>
      <Link href="/idcard" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Student ID card</Text>
        </Pressable>
      </Link>
      <Link href="/checkin" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Checkin</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    gap: 12,
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
