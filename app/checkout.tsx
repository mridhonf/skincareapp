import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useShop } from "../context/ShopContext";

export default function CheckoutScreen() {
  const { paymentMethods, checkout, fetchPaymentMethods, user, createPaymentMethod } = useShop();
  const router = useRouter();
  const [address, setAddress] = useState("");
  const [selectedMethod, setSelectedMethod] = useState<number | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    fetchPaymentMethods();
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, friction: 8 }),
    ]).start();
  // Hanya dijalankan saat screen pertama kali dibuka; fungsi API tidak diubah.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreateDefaultPayment = async () => {
    const success = await createPaymentMethod("GoPay", "wallet", "https://example.com/gopay.png");
    if (success) {
      Alert.alert("Sukses", "Metode pembayaran GoPay berhasil dibuat!");
    }
  };

  const handleProcessCheckout = async () => {
    if (!address.trim()) return Alert.alert("Error", "Alamat pengiriman wajib diisi.");
    if (!selectedMethod) return Alert.alert("Error", "Pilih salah satu metode pembayaran.");

    const success = await checkout(address, selectedMethod);
    if (success) {
      Alert.alert("Sukses", "Transaksi berhasil dibuat!", [
        { text: "Buka Riwayat Pesanan", onPress: () => router.replace({ pathname: "/(tabs)/profile" }) }
      ]);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <FontAwesome name="truck" size={22} color="#db2777" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroTitle}>Pengiriman Aman</Text>
            <Text style={styles.heroDesc}>Lengkapi alamat dan metode pembayaran sebelum transaksi dikirim ke server.</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardLabel}>Akun Customer</Text>
            <FontAwesome name="user-circle" size={15} color="#db2777" />
          </View>
          <Text style={styles.cardMainText}>{user?.name || "Loading..."}</Text>
          <Text style={styles.cardSubText}>{user?.email}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardLabel}>Alamat Pengiriman</Text>
            <FontAwesome name="map-marker" size={15} color="#db2777" />
          </View>
          <TextInput
            placeholder="Tuliskan nama jalan, nomor rumah, kota, dan kode pos paket..."
            placeholderTextColor="#c08497"
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={4}
            style={styles.textArea}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardLabel}>Metode Pembayaran</Text>
            <FontAwesome name="credit-card" size={14} color="#db2777" />
          </View>
          {paymentMethods.length === 0 ? (
            <View style={styles.noPaymentBox}>
              <Text style={styles.noPaymentText}>Belum ada opsi pembayaran di database proyek.</Text>
              <TouchableOpacity onPress={handleCreateDefaultPayment} activeOpacity={0.88} style={styles.createPaymentBtn}>
                <Text style={styles.createPaymentBtnText}>Buat Opsi GoPay Otomatis</Text>
              </TouchableOpacity>
            </View>
          ) : (
            paymentMethods.map((method) => {
              const active = selectedMethod === method.id;
              return (
                <TouchableOpacity
                  key={method.id}
                  onPress={() => setSelectedMethod(method.id)}
                  activeOpacity={0.88}
                  style={[styles.paymentOption, active && styles.paymentOptionActive]}
                >
                  <View style={styles.paymentLeft}>
                    <View style={[styles.paymentIcon, active && styles.paymentIconActive]}>
                      <FontAwesome name={method.type === "bank" ? "bank" : "mobile"} size={14} color={active ? "#ffffff" : "#db2777"} />
                    </View>
                    <Text style={[styles.paymentName, active && styles.paymentNameActive]}>{method.name}</Text>
                  </View>
                  <View style={[styles.badge, active && styles.badgeActive]}><Text style={[styles.badgeText, active && styles.badgeTextActive]}>{method.type}</Text></View>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <TouchableOpacity onPress={handleProcessCheckout} activeOpacity={0.9} style={styles.payBtn}>
          <Text style={styles.payBtnText}>Kirim Transaksi ke Server</Text>
          <FontAwesome name="send" size={14} color="#ffffff" />
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff7fb", padding: 16 },
  scrollContent: { paddingBottom: 32 },
  heroCard: {
    backgroundColor: "#db2777",
    padding: 18,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginBottom: 16,
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 6,
  },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: { color: "#ffffff", fontSize: 19, fontWeight: "900" },
  heroDesc: { color: "#ffe4ef", fontSize: 12, marginTop: 4, lineHeight: 18, fontWeight: "600" },
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 22,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  cardHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 7 },
  cardLabel: { fontSize: 11, fontWeight: "900", color: "#be185d", textTransform: "uppercase" },
  cardMainText: { fontSize: 16, fontWeight: "900", color: "#1f2937" },
  cardSubText: { fontSize: 12, color: "#6b7280", marginTop: 2, fontWeight: "600" },
  noPaymentBox: { backgroundColor: "#fff7fb", padding: 12, borderRadius: 16, borderWidth: 1, borderColor: "#fbcfe8" },
  noPaymentText: { fontSize: 12, color: "#ef4444", marginTop: 4, fontWeight: "700" },
  textArea: {
    backgroundColor: "#fff7fb",
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#fbcfe8",
    fontSize: 13,
    textAlignVertical: "top",
    marginTop: 4,
    color: "#1f2937",
    minHeight: 96,
  },
  paymentOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#fbcfe8",
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
    backgroundColor: "#ffffff",
  },
  paymentOptionActive: { borderColor: "#db2777", backgroundColor: "#fff1f7" },
  paymentLeft: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  paymentIcon: { width: 34, height: 34, borderRadius: 13, backgroundColor: "#fff1f7", alignItems: "center", justifyContent: "center" },
  paymentIconActive: { backgroundColor: "#db2777" },
  paymentName: { fontWeight: "800", color: "#374151", flex: 1 },
  paymentNameActive: { color: "#be185d" },
  badge: { backgroundColor: "#f1f5f9", paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  badgeActive: { backgroundColor: "#ffffff" },
  badgeText: { fontSize: 9, color: "#4b5563", fontWeight: "900", textTransform: "uppercase" },
  badgeTextActive: { color: "#be185d" },
  payBtn: {
    backgroundColor: "#db2777",
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
    flexDirection: "row",
    gap: 9,
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 6,
  },
  payBtnText: { color: "#ffffff", fontWeight: "900", fontSize: 16 },
  createPaymentBtn: {
    backgroundColor: "#db2777",
    padding: 11,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },
  createPaymentBtnText: { color: "#ffffff", fontWeight: "900", fontSize: 12 }
});
