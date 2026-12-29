import { Link } from 'expo-router';
import { Pressable, Text, View, StyleSheet  } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/profile" asChild>
        <Pressable>
          <Text>Profile</Text>
        </Pressable>
      </Link>
      <Link href="/students">
        <Pressable>
          <Text>Students</Text>
        </Pressable>
      </Link>
      <Link href="/tasks">
        <Pressable>
          <Text>Tasks</Text>
        </Pressable>
      </Link>
      <Link href="/idcard">
        <Pressable>
          <Text>Student ID card</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
