import React, { useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Product } from "../context/ShopContext";

const { width } = Dimensions.get("window");
const cardWidth = (width - 44) / 2;

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: ProductCardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      friction: 7,
      tension: 90,
    }).start();
  };

  const stockLabel = product.productStock > 0 ? "Ready" : "Habis";

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        activeOpacity={0.92}
        style={styles.productCard}
        testID={`product-card-${product.id}`}
      >
        <View style={styles.imageWrap}>
          {product.productImage ? (
            <Image
              source={{ uri: product.productImage }}
              style={styles.productImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <View style={styles.placeholderIcon}>
                <FontAwesome name="image" size={18} color="#db2777" />
              </View>
              <Text style={styles.imagePlaceholderText}>No Image</Text>
            </View>
          )}

          <View style={styles.floatingBadge}>
            <Text style={styles.floatingBadgeText}>{stockLabel}</Text>
          </View>
        </View>

        <Text style={styles.productName} numberOfLines={1}>
          {product.productName}
        </Text>

        <Text style={styles.productPrice}>
          Rp {product.productPrice.toLocaleString("id-ID")}
        </Text>

        <View style={styles.stockRow}>
          <FontAwesome name="cube" size={10} color="#f472b6" />
          <Text style={styles.productStock}>Stok aktif: {product.productStock}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  productCard: {
    backgroundColor: "#ffffff",
    padding: 10,
    borderRadius: 22,
    width: cardWidth,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 4,
  },
  imageWrap: {
    position: "relative",
    marginBottom: 10,
  },
  imagePlaceholder: {
    width: "100%",
    height: 126,
    backgroundColor: "#fff1f7",
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#fbcfe8",
  },
  imagePlaceholderText: { color: "#be185d", fontSize: 11, marginTop: 6 },
  placeholderIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  productImage: {
    width: "100%",
    height: 126,
    borderRadius: 18,
  },
  floatingBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  floatingBadgeText: {
    color: "#be185d",
    fontWeight: "800",
    fontSize: 9,
    textTransform: "uppercase",
  },
  productName: { fontWeight: "800", color: "#1f2937", fontSize: 14 },
  productPrice: {
    color: "#db2777",
    fontSize: 13,
    fontWeight: "800",
    marginTop: 5,
  },
  stockRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },
  productStock: { color: "#9ca3af", fontSize: 10, fontWeight: "600" },
});
