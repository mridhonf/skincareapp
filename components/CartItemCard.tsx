import React, { useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { CartItem } from "../context/ShopContext";

interface CartItemCardProps {
  item: CartItem;
  onUpdateQty: (cartId: number, qty: number) => void;
  onRemove: (cartId: number) => void;
}

export default function CartItemCard({ item, onUpdateQty, onRemove }: CartItemCardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      friction: 8,
      tension: 90,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        activeOpacity={0.95}
        onPressIn={() => animateTo(0.985)}
        onPressOut={() => animateTo(1)}
        style={styles.cartCard}
        testID={`cart-item-card-${item.id}`}
      >
        <View style={styles.productIcon}>
          <FontAwesome name="shopping-bag" size={17} color="#db2777" />
        </View>

        <View style={styles.cartInfo}>
          <Text style={styles.cartName} numberOfLines={1}>
            {item.product?.productName || "Produk Tidak Dikenal"}
          </Text>
          <Text style={styles.cartPrice}>
            Rp {((item.product?.productPrice || 0) * item.quantity).toLocaleString("id-ID")}
          </Text>
          <Text style={styles.itemMeta}>Qty belanja aktif</Text>
        </View>

        <View style={styles.actionColumn}>
          <View style={styles.qtyWrapper}>
            <TouchableOpacity
              onPress={() => onUpdateQty(item.id, item.quantity - 1)}
              style={styles.qtyActionBtn}
              testID={`btn-decrease-${item.id}`}
            >
              <Text style={styles.qtyActionText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qtyText} testID={`qty-text-${item.id}`}>{item.quantity}</Text>

            <TouchableOpacity
              onPress={() => onUpdateQty(item.id, item.quantity + 1)}
              style={styles.qtyActionBtn}
              testID={`btn-increase-${item.id}`}
            >
              <Text style={styles.qtyActionText}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => onRemove(item.id)}
            style={styles.deleteBtn}
            testID={`btn-delete-${item.id}`}
          >
            <FontAwesome name="trash-o" size={12} color="#ef4444" />
            <Text style={styles.deleteBtnText}>Hapus</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cartCard: {
    backgroundColor: "#ffffff",
    padding: 13,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  productIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "#fff1f7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  cartInfo: { flex: 1, paddingRight: 8 },
  cartName: { fontWeight: "800", color: "#1f2937", fontSize: 14 },
  cartPrice: {
    color: "#db2777",
    fontSize: 13,
    marginTop: 3,
    fontWeight: "800",
  },
  itemMeta: { color: "#9ca3af", fontSize: 10, marginTop: 2, fontWeight: "600" },
  actionColumn: { alignItems: "flex-end", gap: 8 },
  qtyWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff7fb",
    borderWidth: 1,
    borderColor: "#fbcfe8",
    borderRadius: 999,
    overflow: "hidden",
  },
  qtyActionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "#ffffff",
  },
  qtyActionText: { fontWeight: "900", color: "#be185d" },
  qtyText: { paddingHorizontal: 10, fontSize: 12, fontWeight: "900", color: "#1f2937" },
  deleteBtn: {
    backgroundColor: "#fef2f2",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  deleteBtnText: { color: "#ef4444", fontSize: 11, fontWeight: "800" },
});
