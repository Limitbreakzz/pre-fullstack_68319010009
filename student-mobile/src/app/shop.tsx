import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useRouter } from "expo-router";

const shop = () => {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>ร้านสวัสดิการ IT</Text>

        <View style={styles.metaContainer}>
          <Text style={styles.metaText}>เวลาเปิดร้าน: 09:00 - 16:00</Text>
          <Text style={styles.metaText}>ผู้ดูแล: นายล้อมพงษ์ สระทองมี</Text>
          <Text style={styles.metaText}>รหัสนักศึกษา: 68319010009</Text>
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/products")}
          >
            <Text style={styles.primaryButtonText}>ดูสินค้า</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/order")}
          >
            <Text style={styles.secondaryButtonText}>คิดเงิน</Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
}

export default shop

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f1f5f9",
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 14,
    lineHeight: 38,
  },
  metaContainer: {
    gap: 6,
    marginBottom: 24,
  },
  metaText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#334155",
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#1e3a8a",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#eff6ff",
    borderWidth: 1,
    borderColor: "#bfdbfe",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#1e3a8a",
    fontSize: 16,
    fontWeight: "700",
  },
  buttonPressed: {
    opacity: 0.8,
  }
})