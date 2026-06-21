import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import CartItemCard from "../../components/CartItemCard";
import { useShop } from "../../context/ShopContext";

export default function CartScreen() {
  const { cart, updateCartQty, removeFromCart, fetchCart } = useShop();
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    fetchCart();
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, friction: 8 }),
    ]).start();
  // Hanya dijalankan saat screen pertama kali dibuka; fungsi API tidak diubah.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const subtotal = cart.reduce((sum, item) => {
    const harga = item.product?.productPrice || 0;
    return sum + harga * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <View style={styles.emptyOrb}>
          <FontAwesome name="shopping-cart" size={40} color="#db2777" />
        </View>
        <Text style={styles.emptyText}>Keranjang belanja API Anda kosong</Text>
        <Text style={styles.emptySubText}>Yuk pilih produk dulu supaya checkout lebih cepat.</Text>
        <TouchableOpacity
          onPress={() => router.push({ pathname: "/" })}
          activeOpacity={0.88}
          style={styles.shopBtn}
        >
          <Text style={styles.shopBtnText}>Mulai Belanja</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.headerCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View>
          <Text style={styles.headerLabel}>Keranjang Kamu</Text>
          <Text style={styles.headerTitle}>{cart.length} item siap diproses</Text>
        </View>
        <View style={styles.headerIcon}>
          <FontAwesome name="shopping-basket" size={21} color="#db2777" />
        </View>
      </Animated.View>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CartItemCard
            item={item}
            onUpdateQty={updateCartQty}
            onRemove={removeFromCart}
          />
        )}
      />

      <View style={styles.totalBox}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Pembayaran:</Text>
          <Text style={styles.totalPrice}>
            Rp {subtotal.toLocaleString("id-ID")}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push({ pathname: "/checkout" })}
          activeOpacity={0.9}
          style={styles.checkoutBtn}
        >
          <Text style={styles.checkoutBtnText}>Lanjut Ke Pengiriman</Text>
          <FontAwesome name="arrow-right" size={13} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff7fb", padding: 16 },
  centerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff7fb",
    padding: 24,
  },
  emptyOrb: {
    width: 96,
    height: 96,
    borderRadius: 34,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.13,
    shadowRadius: 20,
    elevation: 6,
  },
  emptyText: { color: "#1f2937", marginBottom: 6, fontWeight: "900", fontSize: 17, textAlign: "center" },
  emptySubText: { color: "#9ca3af", marginBottom: 18, fontWeight: "600", textAlign: "center" },
  shopBtn: {
    backgroundColor: "#db2777",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 14,
    elevation: 4,
  },
  shopBtnText: { color: "#ffffff", fontSize: 13, fontWeight: "900" },
  headerCard: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fde7f3",
    marginBottom: 14,
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  headerLabel: { color: "#be185d", fontSize: 12, fontWeight: "800" },
  headerTitle: { color: "#1f2937", fontSize: 20, fontWeight: "900", marginTop: 2 },
  headerIcon: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: "#fff1f7",
    alignItems: "center",
    justifyContent: "center",
  },
  listContent: { paddingBottom: 182 },
  totalBox: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 102,
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  totalLabel: { color: "#6b7280", fontSize: 14, fontWeight: "700" },
  totalPrice: { fontSize: 19, fontWeight: "900", color: "#db2777" },
  checkoutBtn: {
    backgroundColor: "#db2777",
    paddingVertical: 13,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  checkoutBtnText: { color: "#ffffff", fontWeight: "900" },
});
