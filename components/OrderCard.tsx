import React from "react";
import { StyleSheet, Text, View } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Purchase } from "../context/ShopContext";

interface OrderCardProps {
  order: Purchase;
}

export default function OrderCard({ order }: OrderCardProps) {
  const normalizedStatus = String(order.status || "pending").toLowerCase();
  const isDone = ["completed", "success", "paid", "selesai"].includes(normalizedStatus);

  return (
    <View style={styles.orderCard} testID={`order-card-${order.id}`}>
      <View style={styles.orderGlow} />
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.invoiceNo}>Invoice ID: #{order.id}</Text>
          <Text style={styles.orderDate}>
            {order.createdAt
              ? new Date(order.createdAt).toLocaleDateString("id-ID")
              : "Hari ini"}
          </Text>
        </View>

        <View style={[styles.statusBadge, isDone ? styles.statusDone : styles.statusPending]}>
          <Text style={[styles.statusText, isDone ? styles.statusDoneText : styles.statusPendingText]}>
            {order.status}
          </Text>
        </View>
      </View>

      <View style={styles.addressPill}>
        <FontAwesome name="map-marker" size={13} color="#db2777" />
        <Text style={styles.addressText} numberOfLines={1}>
          📍 Alamat: {order.address}
        </Text>
      </View>

      <View style={styles.orderFooter}>
        <View style={styles.methodBox}>
          <Text style={styles.orderMethod}>
            Metode ID: {order.paymentMethod?.name || "Selesai"}
          </Text>
        </View>
        <Text style={styles.orderTotal}>
          Total: Rp {order.totalPrice.toLocaleString("id-ID")}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  orderCard: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 20,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#fde7f3",
    overflow: "hidden",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  orderGlow: {
    position: "absolute",
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#ffe4ef",
    top: -34,
    right: -28,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: 10,
    marginBottom: 10,
  },
  invoiceNo: { fontWeight: "900", fontSize: 13, color: "#374151" },
  orderDate: { fontSize: 10, color: "#9ca3af", marginTop: 2, fontWeight: "600" },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    justifyContent: "center",
  },
  statusDone: { backgroundColor: "#dcfce7" },
  statusPending: { backgroundColor: "#fef3c7" },
  statusText: {
    fontSize: 9,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  statusDoneText: { color: "#047857" },
  statusPendingText: { color: "#92400e" },
  addressPill: {
    backgroundColor: "#fff7fb",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  addressText: { flex: 1, fontSize: 12, color: "#6b7280", fontWeight: "600" },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#fce7f3",
    paddingTop: 10,
  },
  methodBox: {
    backgroundColor: "#f8fafc",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
  },
  orderMethod: { fontSize: 11, color: "#64748b", fontWeight: "700" },
  orderTotal: { fontSize: 13, fontWeight: "900", color: "#db2777" },
});
