import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Product } from "@/types";
import API_URL from "@/config";

const products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data.products);
      setError("");
    } catch (err) {
        setError("โหลดข้อมูลไม่สําเร็จ");
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);
  
  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#1e3a8a" /></View>
  if (error) return <View style={styles.center}><Text style={styles.error}>{error}</Text></View>

  return (
    <View style={styles.screen}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={loadProducts}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.body}>
              <Text style={styles.badge}>{item.category}</Text>
              <Text style={styles.name}>{item.title}</Text>
              <View style={styles.footer}>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <Text style={styles.rating}>★ {item.rating}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  )
}

export default products

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f1f5f9",
  },
  list: {
    padding: 20,
    gap: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 170,
    backgroundColor: "#e2e8f0",
  },
  body: {
    padding: 18,
    gap: 6,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#eff6ff",
    borderWidth: 1,
    borderColor: "#bfdbfe",
    color: "#1e3a8a",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    fontSize: 12,
    fontWeight: "700",
  },
  name: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
    lineHeight: 24,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
  },
  price: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1e3a8a",
  },
  rating: {
    fontSize: 15,
    color: "#d97706",
    fontWeight: "700",
  },
  error: {
    color: "#dc2626",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  }
})