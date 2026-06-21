import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Alert,
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useShop } from "../../context/ShopContext";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const { products, addToCart } = useShop();
  const router = useRouter();
  const product = products.find((p) => p.id === Number(id));
  const [qty, setQty] = useState(1);
  const buttonScale = useRef(new Animated.Value(1)).current;

  if (!product) {
    return (
      <View style={styles.centerContainer}>
        <View style={styles.notFoundIcon}>
          <FontAwesome name="exclamation" size={24} color="#db2777" />
        </View>
        <Text style={styles.notFoundText}>Produk Tidak Ditemukan</Text>
      </View>
    );
  }

  const animateButton = (value: number) => {
    Animated.spring(buttonScale, {
      toValue: value,
      useNativeDriver: true,
      friction: 7,
      tension: 100,
    }).start();
  };

  const handleAddToCart = async () => {
    if (qty > product.productStock) {
      Alert.alert("Gagal", "Jumlah melebihi batas stok aktif proyek.");
      return;
    }
    const success = await addToCart(product.id, qty);
    if (success) {
      Alert.alert("Sukses", "Item berhasil masuk ke keranjang belanja.", [
        { text: "Tetap Disini" },
        { text: "Lihat Cart", onPress: () => router.push("/(tabs)/cart") },
      ]);
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.imageBigPlaceholder}>
          {product.productImage ? (
            <Image source={{ uri: product.productImage }} style={styles.productImage} resizeMode="cover" />
          ) : (
            <View style={styles.imageEmptyContent}>
              <View style={styles.imageIconWrap}>
                <FontAwesome name="leaf" size={28} color="#db2777" />
              </View>
              <Text style={styles.imageBigText}>Pratinjau Gambar Produk</Text>
            </View>
          )}
          <View style={styles.stockFloating}>
            <FontAwesome name="cube" size={11} color="#db2777" />
            <Text style={styles.stockFloatingText}>Stok {product.productStock}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.kicker}>Detail Produk</Text>
          <Text style={styles.title}>{product.productName}</Text>
          <Text style={styles.price}>
            Rp {product.productPrice.toLocaleString("id-ID")}
          </Text>
          <Text style={styles.description}>{product.productDescription}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.qtyContainer}>
          <View>
            <Text style={styles.qtyLabel}>
              Atur Jumlah (Stok: {product.productStock})
            </Text>
            <Text style={styles.qtyHint}>Tekan + atau - untuk ubah pesanan</Text>
          </View>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              onPress={() => setQty(Math.max(1, qty - 1))}
              style={styles.qtyBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.qtyBtnText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{qty}</Text>
            <TouchableOpacity
              onPress={() => setQty(Math.min(product.productStock, qty + 1))}
              style={styles.qtyBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            onPress={handleAddToCart}
            onPressIn={() => animateButton(0.98)}
            onPressOut={() => animateButton(1)}
            activeOpacity={0.92}
            style={styles.primaryButton}
          >
            <FontAwesome name="shopping-cart" size={16} color="#ffffff" />
            <Text style={styles.primaryButtonText}>
              Tambah Ke Keranjang Belanja
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fff7fb" },
  container: { flex: 1, padding: 16 },
  scrollContent: { paddingBottom: 176 },
  centerContainer: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff7fb" },
  notFoundIcon: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  notFoundText: { color: "#1f2937", fontWeight: "900", fontSize: 16 },
  imageBigPlaceholder: {
    width: "100%",
    height: 278,
    backgroundColor: "#ffffff",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 6,
  },
  productImage: { width: "100%", height: "100%" },
  imageEmptyContent: { alignItems: "center" },
  imageIconWrap: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: "#fff1f7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  imageBigText: { color: "#be185d", fontWeight: "900" },
  stockFloating: {
    position: "absolute",
    top: 14,
    right: 14,
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  stockFloatingText: { color: "#be185d", fontWeight: "900", fontSize: 11 },
  infoCard: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#fde7f3",
  },
  kicker: { color: "#db2777", fontSize: 12, fontWeight: "900", textTransform: "uppercase", marginBottom: 6 },
  title: {
    fontSize: 23,
    fontWeight: "900",
    color: "#1f2937",
    marginBottom: 6,
  },
  price: {
    fontSize: 20,
    fontWeight: "900",
    color: "#db2777",
    marginBottom: 12,
  },
  description: { fontSize: 14, color: "#4b5563", lineHeight: 22, fontWeight: "500" },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 16,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 9,
  },
  qtyContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  qtyLabel: { color: "#4b5563", fontSize: 13, fontWeight: "900" },
  qtyHint: { color: "#9ca3af", fontSize: 10, marginTop: 3, fontWeight: "600" },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fbcfe8",
    borderRadius: 999,
    backgroundColor: "#fff7fb",
    overflow: "hidden",
  },
  qtyBtn: {
    paddingVertical: 8,
    paddingHorizontal: 13,
    backgroundColor: "#ffffff",
  },
  qtyBtnText: { fontSize: 16, fontWeight: "900", color: "#be185d" },
  qtyValue: { paddingHorizontal: 17, fontWeight: "900", fontSize: 14, color: "#1f2937" },
  primaryButton: {
    backgroundColor: "#db2777",
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
  },
  primaryButtonText: { color: "#ffffff", fontWeight: "900", fontSize: 15 },
});
