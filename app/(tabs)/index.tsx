import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import ProductCard from "../../components/ProductCard";
import { useShop } from "../../context/ShopContext";

export default function HomeScreen() {
  const { products, categories, fetchProducts, fetchCategories, user } = useShop();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [loadingRefresh, setLoadingRefresh] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  const loadData = async () => {
    setLoadingRefresh(true);
    await Promise.all([fetchProducts(), fetchCategories()]);
    setLoadingRefresh(false);
  };

  useEffect(() => {
    loadData();
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        friction: 8,
      }),
    ]).start();
  // Hanya dijalankan saat screen pertama kali dibuka; fungsi API tidak diubah.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.productName.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      selectedCategory === "Semua" ||
      p.categoryId === categories.find((c) => c.categoryName === selectedCategory)?.id;
    return matchSearch && matchCat;
  });

  const totalStock = products.reduce((sum, product) => sum + product.productStock, 0);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.animatedContent,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <View style={styles.headerCard}>
          <View style={styles.heroGlowOne} />
          <View style={styles.heroGlowTwo} />
          <View style={styles.headerTopRow}>
            <View>
              <Text style={styles.subGreeting}>Halo, {user?.name}</Text>
              <Text style={styles.mainGreeting}>Glow Care Store</Text>
            </View>
            <View style={styles.avatarMini}>
              <Text style={styles.avatarMiniText}>
                {user?.name?.substring(0, 1).toUpperCase() || "G"}
              </Text>
            </View>
          </View>
          <Text style={styles.heroText}>Rawat kebutuhan belanja kamu dengan katalog yang ringan, rapi, dan cepat.</Text>

          <View style={styles.statsRow}>
            <View style={styles.statPill}>
              <Text style={styles.statNumber}>{products.length}</Text>
              <Text style={styles.statLabel}>Produk</Text>
            </View>
            <View style={styles.statPill}>
              <Text style={styles.statNumber}>{categories.length}</Text>
              <Text style={styles.statLabel}>Kategori</Text>
            </View>
            <View style={styles.statPill}>
              <Text style={styles.statNumber}>{totalStock}</Text>
              <Text style={styles.statLabel}>Stok</Text>
            </View>
          </View>
        </View>

        <View style={styles.searchWrap}>
          <FontAwesome name="search" size={15} color="#db2777" />
          <TextInput
            placeholder="Cari produk di proyek ini..."
            placeholderTextColor="#c08497"
            value={search}
            onChangeText={setSearch}
            style={styles.searchBar}
          />
        </View>

        <View style={styles.categoryContainer}>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              const active = selectedCategory === item.categoryName;
              return (
                <TouchableOpacity
                  onPress={() => setSelectedCategory(item.categoryName)}
                  activeOpacity={0.85}
                  style={[styles.categoryBadge, active && styles.categoryBadgeActive]}
                >
                  <Text style={[styles.categoryText, active && styles.categoryTextActive]}>
                    {item.categoryName}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </Animated.View>

      {loadingRefresh ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#db2777" />
          <Text style={styles.loadingText}>Memuat katalog glow...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productList}
          refreshControl={
            <RefreshControl refreshing={loadingRefresh} onRefresh={loadData} tintColor="#db2777" />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>✨</Text>
              <Text style={styles.emptyTitle}>Produk belum ditemukan</Text>
              <Text style={styles.emptyDesc}>Coba kata kunci atau kategori lain.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => router.push({ pathname: "/product/[id]", params: { id: item.id } })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff7fb", padding: 16, paddingBottom: 0 },
  animatedContent: { zIndex: 2 },
  headerCard: {
    backgroundColor: "#db2777",
    padding: 18,
    borderRadius: 28,
    marginBottom: 14,
    overflow: "hidden",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.2,
    shadowRadius: 22,
    elevation: 8,
  },
  heroGlowOne: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255,255,255,0.14)",
    top: -56,
    right: -30,
  },
  heroGlowTwo: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(253,242,248,0.14)",
    bottom: -38,
    left: -28,
  },
  headerTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  subGreeting: { color: "#ffe4ef", fontSize: 13, fontWeight: "700" },
  mainGreeting: { fontSize: 25, fontWeight: "900", color: "#ffffff", marginTop: 2 },
  avatarMini: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
  },
  avatarMiniText: { color: "#ffffff", fontWeight: "900", fontSize: 18 },
  heroText: { color: "#ffe4ef", lineHeight: 19, marginTop: 12, fontSize: 13, fontWeight: "600" },
  statsRow: { flexDirection: "row", gap: 8, marginTop: 16 },
  statPill: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderRadius: 18,
    paddingVertical: 10,
    alignItems: "center",
  },
  statNumber: { color: "#ffffff", fontSize: 18, fontWeight: "900" },
  statLabel: { color: "#ffe4ef", fontSize: 10, fontWeight: "800", marginTop: 2 },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#fbcfe8",
    marginBottom: 14,
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  searchBar: { flex: 1, paddingVertical: 13, paddingHorizontal: 10, color: "#1f2937", fontWeight: "600" },
  categoryContainer: { marginBottom: 14 },
  categoryBadge: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: "#ffffff",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#fbcfe8",
  },
  categoryBadgeActive: { backgroundColor: "#db2777", borderColor: "#db2777" },
  categoryText: { color: "#9d174d", fontWeight: "800", fontSize: 12 },
  categoryTextActive: { color: "#ffffff" },
  loadingBox: { flex: 1, alignItems: "center", justifyContent: "center" },
  loadingText: { marginTop: 12, color: "#be185d", fontWeight: "700" },
  productList: { paddingBottom: 116 },
  gridRow: { justifyContent: "space-between" },
  emptyState: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "#fde7f3",
  },
  emptyIcon: { fontSize: 34 },
  emptyTitle: { color: "#1f2937", fontWeight: "900", marginTop: 8 },
  emptyDesc: { color: "#9ca3af", fontSize: 12, marginTop: 4 },
});
