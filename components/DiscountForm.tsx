import React, { useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";

interface DiscountFormProps {
  onCalculate: (price: number) => void;
}
export default function DiscountForm({ onCalculate }: DiscountFormProps) {
  const [price, setPrice] = useState("");
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    Animated.spring(scale, { toValue: value, useNativeDriver: true, friction: 7 }).start();
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleBadge}>
        <FontAwesome name="percent" size={16} color="#db2777" />
      </View>
      <Text style={styles.title}>Aplikasi Diskon</Text>
      <Text style={styles.subtitle}>Masukkan harga untuk melihat total akhir setelah diskon.</Text>

      <View style={styles.inputWrap}>
        <Text style={styles.currency}>Rp</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Masukkan Harga"
          placeholderTextColor="#c08497"
          value={price}
          onChangeText={setPrice}
          testID="input-harga"
        />
      </View>

      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => onCalculate(Number(price))}
          onPressIn={() => animateTo(0.98)}
          onPressOut={() => animateTo(1)}
          activeOpacity={0.9}
          testID="tombol-hitung"
        >
          <Text style={styles.buttonText}>Pergi ke Discount</Text>
          <FontAwesome name="arrow-right" size={13} color="#ffffff" />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    gap: 14,
    backgroundColor: "#ffffff",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 6,
  },
  titleBadge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "#fff1f7",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    textAlign: "center",
    color: "#1f2937",
  },
  subtitle: { textAlign: "center", color: "#9ca3af", fontWeight: "600", fontSize: 12, lineHeight: 18 },
  button: {
    backgroundColor: "#db2777",
    padding: 15,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "900",
    textAlign: "center",
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fbcfe8",
    backgroundColor: "#fff7fb",
    borderRadius: 18,
    paddingHorizontal: 13,
  },
  currency: { color: "#db2777", fontWeight: "900", marginRight: 7 },
  input: {
    flex: 1,
    paddingVertical: 13,
    color: "#1f2937",
    fontWeight: "700",
  },
});
