import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

function calculateTotal(price: number, quantity: number) {
  return price * quantity
}

const calc = () => {
    const [price, setPrice] = useState("");
    const [quantity, setQuantity ] = useState("");

    const total = calculateTotal(Number(price), Number(quantity))
    const vat = total * 0.07
    const totalVat = total + vat

  return (
    <View style={styles.container}>
      <Text style={styles.title}>calculate มหาเทพจงรู้ จงตื่น จงเบิกบาน</Text>
      <TextInput
        style={styles.input}
        placeholder='ราคา'
        keyboardType='numeric'
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        style={styles.input}
        placeholder='จำนวน'
        value={quantity}
        onChangeText={setQuantity}
      />
      {price !== '' && quantity !== '' ? (
        <>
          <Text style={styles.text}>
              รวมได้: {total.toFixed(2)} บาท
          </Text>

          <Text style={styles.text}>
              Vat 7% {vat.toFixed(2)} บาท
          </Text>

          <Text style={styles.result}>
              รวม VAT: {totalVat.toFixed(2)} บาท
          </Text>
        </>
      ) : (
        <Text style={styles.text_alert}>
          กรุณากรอกราคาและจำนวน
        </Text>
      )}
    </View>
  )
}

export default calc

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
  },
  text: {
    fontSize: 20,
  },
  text_alert: {
    fontSize: 20,
    color: "#ff0000",
  },
  result: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'green',
  },
})