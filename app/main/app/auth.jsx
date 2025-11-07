// 🔥 Fixed: Only routing updated to /main

import { AntDesign, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  PixelRatio,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

// Pixel-aware scale helper
const { width: SCREEN_W } = Dimensions.get("window");
const BASE_WIDTH = 375; // design baseline (1:1 target)
const scale = (px) =>
  Math.round(PixelRatio.roundToNearestPixel((px * SCREEN_W) / BASE_WIDTH));

export default function Auth() {
  const [screen, setScreen] = useState("signup");

  // signup
  const [school, setSchool] = useState("");
  const [signupEmail, setSignupEmail] = useState("");

  // create password
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdError, setPwdError] = useState("");

  // login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // forgot/code
  const [forgotEmail, setForgotEmail] = useState("");
  const [code, setCode] = useState(["", "", "", ""]);
  const codeRefs = useRef([]);
  const [codeError, setCodeError] = useState("");

  // ✅ Updated route destination
  const goToMain = () => router.replace("/main");

  const handleSignupContinue = () => {
    if (!school.trim() || !signupEmail.trim()) return;
    setScreen("createPassword");
  };

  const handleCreatePasswordContinue = () => {
    if (!password || !confirmPassword) {
      setPwdError("Please fill both password fields");
      return;
    }
    if (password !== confirmPassword) {
      setPwdError("Passwords don't match");
      return;
    }
    setPwdError("");
    goToMain();
  };

  const handleLogin = () => {
    if (!loginEmail.trim() || !loginPassword) {
      setLoginError("Incorrect account detail");
      return;
    }
    setLoginError("");
    goToMain();
  };

  const handleForgotContinue = () => {
    if (!forgotEmail.trim()) return setCodeError("Enter your email");
    setCodeError("");
    setScreen("code");
  };

  const handleVerifyCode = () => {
    const joined = code.join("");
    if (joined.length < 4) {
      setCodeError("Incorrect code");
      return;
    }
    setCodeError("");
    goToMain();
  };

  const onChangeCode = (txt, idx) => {
    const only = txt.replace(/[^0-9]/g, "").slice(0, 1);
    const copy = [...code];
    copy[idx] = only;
    setCode(copy);
    if (only && codeRefs.current[idx + 1]) codeRefs.current[idx + 1].focus();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.wrap}
        >
          <View style={styles.container}>
            <View style={styles.logoRow}>
              <Text style={styles.logo}>CBay</Text>
            </View>

            {screen === "signup" && (
              <View style={styles.card}>
                <Text style={styles.h1}>Create an account</Text>
                <Text style={styles.h2}>Sign up to get started</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Select your school"
                  placeholderTextColor="#9CA3AF"
                  value={school}
                  onChangeText={setSchool}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  placeholderTextColor="#9CA3AF"
                  value={signupEmail}
                  onChangeText={setSignupEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={handleSignupContinue}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryBtnText}>Continue</Text>
                </TouchableOpacity>

                <Text style={styles.or}>Or</Text>

                <View style={styles.socialRow}>
                  <TouchableOpacity style={styles.social} activeOpacity={0.85}>
                    <AntDesign name="google" size={scale(20)} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.social} activeOpacity={0.85}>
                    <Ionicons name="logo-apple" size={scale(20)} />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  onPress={() => setScreen("login")}
                  style={styles.centerLink}
                >
                  <Text style={styles.linkText}>
                    Already have an account?{" "}
                    <Text style={{ fontWeight: "700" }}>Sign in</Text>
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {screen === "createPassword" && (
              <View style={styles.card}>
                <Text style={styles.h1}>Please enter your password</Text>
                <Text style={styles.h2}></Text>

                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  value={password}
                  onChangeText={(t) => {
                    setPassword(t);
                    if (pwdError) setPwdError("");
                  }}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Confirm password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={(t) => {
                    setConfirmPassword(t);
                    if (pwdError) setPwdError("");
                  }}
                />

                {pwdError ? <Text style={styles.error}>{pwdError}</Text> : null}

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={handleCreatePasswordContinue}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryBtnText}>Continue</Text>
                </TouchableOpacity>
              </View>
            )}

            {screen === "login" && (
              <View style={styles.card}>
                <Text style={styles.h1}>Sign in</Text>
                <Text style={styles.h2}>Sign in to your account</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  value={loginEmail}
                  onChangeText={(t) => {
                    setLoginEmail(t);
                    if (loginError) setLoginError("");
                  }}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  value={loginPassword}
                  onChangeText={(t) => {
                    setLoginPassword(t);
                    if (loginError) setLoginError("");
                  }}
                  secureTextEntry
                />

                {loginError ? (
                  <Text style={styles.error}>{loginError}</Text>
                ) : null}

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={handleLogin}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryBtnText}>Sign in</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setScreen("forgot")}
                  style={styles.centerLink}
                >
                  <Text style={styles.linkText}>Forgot password?</Text>
                </TouchableOpacity>
              </View>
            )}

            {screen === "forgot" && (
              <View style={styles.card}>
                <Text style={styles.h1}>Security code to reset password</Text>
                <Text style={styles.h2}>
                  Insert security code sent to your email
                </Text>

                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  value={forgotEmail}
                  onChangeText={(t) => {
                    setForgotEmail(t);
                    if (codeError) setCodeError("");
                  }}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />

                {codeError ? (
                  <Text style={styles.error}>{codeError}</Text>
                ) : null}

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={handleForgotContinue}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryBtnText}>Continue</Text>
                </TouchableOpacity>
              </View>
            )}

            {screen === "code" && (
              <View style={styles.card}>
                <Text style={styles.h1}>Enter security code</Text>
                <Text style={styles.h2}>
                  Enter the 4-digit code sent to your email
                </Text>

                <View style={styles.codeRowWrap}>
                  {code.map((d, i) => (
                    <TextInput
                      key={i}
                      ref={(r) => (codeRefs.current[i] = r)}
                      value={d}
                      onChangeText={(t) => onChangeCode(t, i)}
                      keyboardType={
                        Platform.OS === "ios" ? "number-pad" : "numeric"
                      }
                      maxLength={1}
                      style={styles.codeInput}
                      textContentType="oneTimeCode"
                    />
                  ))}
                </View>

                {codeError ? (
                  <Text style={styles.error}>{codeError}</Text>
                ) : null}

                <TouchableOpacity
                  style={[
                    styles.primaryBtn,
                    code.join("").length === 4 && styles.activeBtn,
                  ]}
                  onPress={handleVerifyCode}
                  activeOpacity={0.85}
                >
                  <Text style={styles.primaryBtnText}>Continue</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

// ✅ Styles unchanged
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  wrap: { flex: 1 },
  container: { flex: 1, paddingHorizontal: scale(24), paddingTop: scale(36) },
  logoRow: { alignItems: "center", marginBottom: scale(10) },
  logo: { fontSize: scale(36), fontWeight: "800", color: "#0B2545" },
  card: { marginTop: scale(8), marginBottom: scale(40) },
  h1: {
    fontSize: scale(22),
    fontWeight: "700",
    color: "#0B2545",
    marginBottom: scale(6),
  },
  h2: { fontSize: scale(13), color: "#6B7280", marginBottom: scale(18) },
  input: {
    height: scale(52),
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: scale(14),
    marginBottom: scale(14),
    fontSize: scale(15),
    backgroundColor: "#FFFFFF",
  },
  primaryBtn: {
    marginTop: scale(10),
    height: scale(52),
    borderRadius: scale(12),
    backgroundColor: "#1A365D",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: scale(16) },
  activeBtn: { backgroundColor: "#163252" },
  or: {
    textAlign: "center",
    marginTop: scale(12),
    color: "#9CA3AF",
    marginBottom: scale(8),
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: scale(12),
    marginBottom: scale(12),
  },
  social: {
    width: scale(56),
    height: scale(48),
    borderRadius: scale(10),
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: scale(8),
    backgroundColor: "#FFFFFF",
  },
  centerLink: { alignItems: "center", marginTop: scale(12) },
  linkText: { color: "#0B2545", fontSize: scale(14) },
  forgot: { color: "#1A365D", textAlign: "center", marginTop: scale(10) },
  codeRowWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: scale(18),
  },
  codeInput: {
    width: scale(64),
    height: scale(64),
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: "#E5E7EB",
    textAlign: "center",
    fontSize: scale(20),
    fontWeight: "700",
  },
  error: { color: "#E03A3A", marginTop: scale(8), textAlign: "center" },
});


