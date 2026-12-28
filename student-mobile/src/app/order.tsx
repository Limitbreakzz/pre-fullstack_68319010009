import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

function calculateTotal(price: number, quantity: number) {
  return price * quantity;
}

const order = () => {
  const [price, setPrice] = useState("");
  const [count, setCount] = useState(1);

  const numericPrice = Number(price.trim());
  const isValidPrice =
    price.trim() !== "" && Number.isFinite(numericPrice) && numericPrice > 0;

  const total = isValidPrice ? calculateTotal(numericPrice, count) : 0;
  const discount = isValidPrice && total >= 200 ? total * 0.1 : 0;
  const netTotal = isValidPrice ? total - discount : 0;

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>คำนวณราคาสินค้า</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>ราคาต่อชิ้น (บาท)</Text>
          <TextInput
            style={styles.input}
            placeholder="0.00"
            placeholderTextColor="#94a3b8"
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>จำนวน</Text>
          <View style={styles.row}>
            <Pressable
              style={({ pressed }) => [
                styles.secondaryButton,
                count <= 1 && styles.buttonDisabled,
                pressed && count > 1 && styles.buttonPressed,
              ]}
              onPress={() => setCount((prev) => (prev > 1 ? prev - 1 : 1))}
              disabled={count <= 1}
            >
              <Text style={styles.secondaryButtonText}>- ลด</Text>
            </Pressable>

            <Text style={styles.number}>{count}</Text>

            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => setCount((prev) => prev + 1)}
            >
              <Text style={styles.primaryButtonText}>+ เพิ่ม</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.summaryBox}>
          {isValidPrice ? (
            <>
              <View style={styles.summaryRow}>
                <Text style={styles.text}>ยอดรวม</Text>
                <Text style={styles.valueText}>{total.toFixed(2)} บาท</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.text}>ส่วนลด (10% เมื่อครบ 200 บาท)</Text>
                <Text style={styles.discountText}>-{discount.toFixed(2)} บาท</Text>
              </View>

              <View style={[styles.summaryRow, styles.resultRow]}>
                <Text style={styles.resultLabel}>ยอดสุทธิ</Text>
                <Text style={styles.result}>{netTotal.toFixed(2)} บาท</Text>
              </View>
            </>
          ) : (
            <Text style={styles.text_alert}>กรุณากรอกราคาสินค้า</Text>
          )}
        </View>
      </View>
    </View>
  )
}

export default order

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
    gap: 18,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
    lineHeight: 36,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#334155",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
    backgroundColor: "#f8fafc",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  number: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
    minWidth: 48,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#1e3a8a",
    paddingVertical: 12,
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
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "#1e3a8a",
    fontSize: 16,
    fontWeight: "700",
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  summaryBox: {
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 16,
    gap: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    fontSize: 15,
    color: "#475569",
    flexShrink: 1,
    marginRight: 8,
  },
  valueText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  discountText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16a34a",
  },
  text_alert: {
    fontSize: 16,
    fontWeight: "700",
    color: "#dc2626",
    textAlign: "center",
    paddingVertical: 8,
  },
  resultRow: {
    marginTop: 4,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  resultLabel: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0f172a",
  },
  result: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1e3a8a",
  },
})