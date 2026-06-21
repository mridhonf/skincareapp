import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import DiscountForm from "../components/DiscountForm";

export default function DiscountScreen() {
  const [total, setTotal] = useState<number | null>(null);

  const handleCalculate = (price: number) => {
    const discount = price * 0.1;
    setTotal(price - discount);
  };

  return (
    <View style={styles.container}>
      <DiscountForm onCalculate={handleCalculate} />
      {total !== null && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>Hasil Diskon 10%</Text>
          <Text style={styles.resultText}>Total Bayar: Rp {total}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff7fb",
    justifyContent: "center",
    padding: 20,
  },
  resultCard: {
    marginTop: 16,
    backgroundColor: "#db2777",
    borderRadius: 22,
    padding: 18,
    alignItems: "center",
  },
  resultLabel: { color: "#ffe4ef", fontWeight: "800", fontSize: 12, marginBottom: 4 },
  resultText: { color: "#ffffff", fontWeight: "900", fontSize: 18 },
});
