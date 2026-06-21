import React, { useEffect, useRef } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import OrderCard from "../../components/OrderCard";
import { useShop } from "../../context/ShopContext";

export default function ProfileScreen() {
  const { purchases, fetchPurchases, user, logout } = useShop();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    fetchPurchases();
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, friction: 8 }),
    ]).start();
  // Hanya dijalankan saat screen pertama kali dibuka; fungsi API tidak diubah.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalSpent = purchases.reduce((sum, order) => sum + (order.totalPrice || 0), 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <Animated.View style={[styles.profileCard, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.profileGlowOne} />
        <View style={styles.profileGlowTwo} />
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.substring(0, 2).toUpperCase() || "U"}
          </Text>
        </View>
        <Text style={styles.profileName}>{user?.name || "Loading..."}</Text>
        <Text style={styles.profileNim}>
          Role Pembeli | Kelompok Multi-tenant
        </Text>

        <View style={styles.profileStats}>
          <View style={styles.profileStatItem}>
            <Text style={styles.profileStatNumber}>{purchases.length}</Text>
            <Text style={styles.profileStatLabel}>Order</Text>
          </View>
          <View style={styles.profileStatDivider} />
          <View style={styles.profileStatItem}>
            <Text style={styles.profileStatNumber}>Rp {totalSpent.toLocaleString("id-ID")}</Text>
            <Text style={styles.profileStatLabel}>Total</Text>
          </View>
        </View>

        <TouchableOpacity onPress={logout} activeOpacity={0.86} style={styles.logoutBtn}>
          <FontAwesome name="sign-out" size={13} color="#ef4444" />
          <Text style={styles.logoutText}>Keluar / Sign Out</Text>
        </TouchableOpacity>
      </Animated.View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>
            Riwayat Pembelian Riil (Database API)
          </Text>
          <Text style={styles.sectionSubtitle}>Semua transaksi yang tersimpan di server.</Text>
        </View>
        <View style={styles.sectionIcon}>
          <FontAwesome name="history" size={14} color="#db2777" />
        </View>
      </View>

      {purchases.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🧾</Text>
          <Text style={styles.emptyText}>
            Belum ada riwayat transaksi terdaftar di server.
          </Text>
        </View>
      ) : (
        purchases.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff7fb", padding: 16 },
  scrollContent: { paddingBottom: 116 },
  profileCard: {
    backgroundColor: "#db2777",
    padding: 18,
    borderRadius: 28,
    alignItems: "center",
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 8,
  },
  profileGlowOne: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "rgba(255,255,255,0.14)",
    top: -52,
    right: -30,
  },
  profileGlowTwo: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(255,255,255,0.12)",
    bottom: -48,
    left: -28,
  },
  avatar: {
    width: 70,
    height: 70,
    backgroundColor: "#ffffff",
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  avatarText: { color: "#db2777", fontWeight: "900", fontSize: 21 },
  profileName: { fontSize: 20, fontWeight: "900", color: "#ffffff" },
  profileNim: {
    color: "#ffe4ef",
    fontSize: 12,
    marginTop: 3,
    marginBottom: 14,
    fontWeight: "700",
  },
  profileStats: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.16)",
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 10,
    width: "100%",
    marginBottom: 14,
  },
  profileStatItem: { flex: 1, alignItems: "center" },
  profileStatNumber: { color: "#ffffff", fontWeight: "900", fontSize: 14 },
  profileStatLabel: { color: "#ffe4ef", fontSize: 10, marginTop: 3, fontWeight: "800" },
  profileStatDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.22)" },
  logoutBtn: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  logoutText: { color: "#ef4444", fontSize: 12, fontWeight: "900" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "900",
    color: "#6b7280",
    textTransform: "uppercase",
  },
  sectionSubtitle: { color: "#9ca3af", fontSize: 11, marginTop: 3, fontWeight: "600" },
  sectionIcon: {
    width: 34,
    height: 34,
    borderRadius: 13,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#fde7f3",
  },
  emptyCard: {
    backgroundColor: "#ffffff",
    padding: 28,
    borderRadius: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fde7f3",
  },
  emptyEmoji: { fontSize: 34, marginBottom: 8 },
  emptyText: { color: "#9ca3af", fontSize: 13, textAlign: "center", fontWeight: "600" },
});
