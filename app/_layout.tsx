import { Stack } from "expo-router";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { ShopProvider, useShop } from "../context/ShopContext";

function RootContent() {
  const { token, login, register, loading } = useShop();
  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const scale = useRef(new Animated.Value(1)).current;

  const handleSubmit = async () => {
    if (!email || !password || (!isLoginView && !name)) {
      alert("Isi semua bidang form!");
      return;
    }
    if (isLoginView) {
      await login(email, password);
    } else {
      const success = await register(name, email, password);
      if (success) setIsLoginView(true);
    }
  };

  const animateButton = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      friction: 7,
      tension: 100,
    }).start();
  };

  if (!token) {
    return (
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.authScreen}>
        <ScrollView contentContainerStyle={styles.authContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.brandOrbOne} />
          <View style={styles.brandOrbTwo} />
          <View style={styles.authCard}>
            <View style={styles.logoWrap}>
              <FontAwesome name="leaf" size={28} color="#db2777" />
            </View>
            <Text style={styles.authTitle}>{isLoginView ? "Sign In" : "Register"}</Text>
            <Text style={styles.authSubtitle}>Sistem E-Commerce Multi-tenant</Text>

            {!isLoginView && (
              <View style={styles.inputWrap}>
                <FontAwesome name="user" size={14} color="#db2777" />
                <TextInput placeholder="Nama Lengkap" placeholderTextColor="#c08497" value={name} onChangeText={setName} style={styles.input} />
              </View>
            )}
            <View style={styles.inputWrap}>
              <FontAwesome name="envelope" size={13} color="#db2777" />
              <TextInput placeholder="Email" placeholderTextColor="#c08497" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={styles.input} />
            </View>
            <View style={styles.inputWrap}>
              <FontAwesome name="lock" size={16} color="#db2777" />
              <TextInput placeholder="Password" placeholderTextColor="#c08497" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
            </View>

            {loading ? (
              <View style={styles.loadingAuth}>
                <ActivityIndicator size="large" color="#db2777" />
                <Text style={styles.loadingAuthText}>Memproses akun...</Text>
              </View>
            ) : (
              <Animated.View style={{ transform: [{ scale }] }}>
                <TouchableOpacity
                  onPress={handleSubmit}
                  onPressIn={() => animateButton(0.98)}
                  onPressOut={() => animateButton(1)}
                  activeOpacity={0.9}
                  style={styles.authBtn}
                >
                  <Text style={styles.authBtnText}>{isLoginView ? "Masuk" : "Daftar"}</Text>
                  <FontAwesome name="arrow-right" size={13} color="#ffffff" />
                </TouchableOpacity>
              </Animated.View>
            )}

            <TouchableOpacity onPress={() => setIsLoginView(!isLoginView)} activeOpacity={0.85} style={styles.switchBtn}>
              <Text style={styles.switchText}>
                {isLoginView ? "Belum punya akun? Daftar" : "Sudah terdaftar? Login"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: "#fff7fb" },
        headerTintColor: "#be185d",
        headerTitleStyle: { fontWeight: "900" },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="product/[id]" options={{ headerShown: true, title: "Detail Produk" }} />
      <Stack.Screen name="checkout" options={{ headerShown: true, title: "Pengiriman" }} />
      <Stack.Screen name="discount" options={{ headerShown: true, title: "Discount" }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <ShopProvider>
      <RootContent />
    </ShopProvider>
  );
}

const styles = StyleSheet.create({
  authScreen: { flex: 1, backgroundColor: "#fff7fb" },
  authContainer: { flexGrow: 1, justifyContent: "center", padding: 20, overflow: "hidden" },
  brandOrbOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#ffe4ef",
    top: -70,
    right: -80,
  },
  brandOrbTwo: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#fbcfe8",
    bottom: -60,
    left: -75,
  },
  authCard: {
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#fde7f3",
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.14,
    shadowRadius: 26,
    elevation: 9,
  },
  logoWrap: {
    width: 68,
    height: 68,
    borderRadius: 24,
    backgroundColor: "#fff1f7",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#fbcfe8",
  },
  authTitle: { fontSize: 25, fontWeight: "900", textAlign: "center", color: "#1f2937" },
  authSubtitle: { fontSize: 12, color: "#9ca3af", textAlign: "center", marginTop: 4, marginBottom: 22, fontWeight: "600" },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff7fb",
    borderWidth: 1,
    borderColor: "#fbcfe8",
    paddingHorizontal: 13,
    borderRadius: 17,
    marginBottom: 12,
  },
  input: { flex: 1, paddingVertical: 13, paddingHorizontal: 10, color: "#1f2937", fontWeight: "600" },
  authBtn: {
    backgroundColor: "#db2777",
    padding: 15,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    shadowColor: "#db2777",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 6,
  },
  authBtnText: { color: "#ffffff", fontWeight: "900", fontSize: 15 },
  switchBtn: { marginTop: 17, alignItems: "center" },
  switchText: { color: "#db2777", fontWeight: "800" },
  loadingAuth: { alignItems: "center", paddingVertical: 8 },
  loadingAuthText: { color: "#be185d", fontWeight: "700", marginTop: 8, fontSize: 12 },
});
