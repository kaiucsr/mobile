import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Link } from "expo-router";
import Screen from "../components/Screen";
import { colors, fonts } from "../constants/theme";

export default function LoginScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Pressable
          disabled
          accessibilityLabel="Voltar"
          style={styles.backButton}
        >
          <View style={styles.backIcon} />
        </Pressable>
        <Text style={styles.headerTitle}>Login</Text>
      </View>

      <View style={styles.brand}>
        <Image
          source={require("../assets/LogoSemBG.png")}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="ComeAí"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Entre na sua conta
        </Text>

        <View style={styles.card}>
          <View style={styles.field}>
            <Text style={styles.label}>E-mail</Text>
            <View style={styles.inputContainer}>
              <View style={styles.mailIcon} accessible={false}>
                <View style={styles.mailFlap} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="seuemail@exemplo.com"
                placeholderTextColor="#A5A5A5"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                accessibilityLabel="E-mail"
                underlineColorAndroid="transparent"
              />
            </View>
          </View>

          <View style={[styles.field, styles.passwordField]}>
            <Text style={styles.label}>Senha</Text>
            <View style={styles.inputContainer}>
              <View style={styles.lockIcon} accessible={false}>
                <View style={styles.lockLoop} />
                <View style={styles.lockBody}>
                  <View style={styles.keyhole} />
                </View>
              </View>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#A5A5A5"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                accessibilityLabel="Senha"
                underlineColorAndroid="transparent"
              />
              <View style={styles.eyeIcon} accessible={false}>
                <View style={styles.eyePupil} />
              </View>
            </View>
          </View>

          <View style={styles.options}>
            <View
              style={styles.remember}
              accessibilityRole="checkbox"
              accessibilityLabel="Lembrar de mim"
            >
              <View style={styles.checkbox} />
              <Text style={styles.rememberText}>Lembrar de mim</Text>
            </View>
            <Pressable disabled>
              <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
            </Pressable>
          </View>
          <Link href="/home" asChild>
            <Pressable style={styles.loginButton}>
              <Text style={styles.loginButtonText}>Entrar</Text>
              <View style={styles.arrowIcon} accessible={false}>
                <View style={styles.arrowLine} />
                <View style={styles.arrowHead} />
              </View>
            </Pressable>
          </Link>
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OU CONTINUE COM</Text>
          <View style={styles.dividerLine} />
        </View>

        <Pressable disabled style={styles.guestButton}>
          <View style={styles.bagIcon} accessible={false}>
            <View style={styles.bagHandle} />
            <View style={styles.bagBody} />
          </View>
          <Text style={styles.guestButtonText}>Continuar como Convidado</Text>
        </Pressable>

        <View style={styles.guestNotice}>
          <View style={styles.infoIcon} accessible={false}>
            <Text style={styles.infoIconText}>i</Text>
          </View>
          <View style={styles.guestNoticeBody}>
            <Text style={styles.guestNoticeTitle}>Modo Convidado</Text>
            <Text style={styles.guestNoticeText}>
              Você poderá navegar pelos restaurantes e cardápios livremente, mas
              seus dados, endereços salvos e histórico de pedidos não ficarão
              gravados.
            </Text>
          </View>
        </View>

        <View style={styles.signup}>
          <Text style={styles.signupText}>Não tem uma conta?</Text>
          <Link href="/register" asChild>
            <Pressable>
              <Text style={styles.signupLink}>Cadastre-se gratuitamente</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F6EFE9",
  },
  backButton: {
    width: 34,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    width: 10,
    height: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.text,
    transform: [{ rotate: "45deg" }],
  },
  headerTitle: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.text,
  },
  brand: {
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 26,
  },
  logo: {
    width: 180,
    height: 104,
  },
  content: {
    paddingHorizontal: 14,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 21,
    lineHeight: 28,
    color: colors.text,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 20,
    boxShadow: "0 3px 8px rgba(125, 66, 30, 0.04)",
  },
  field: {
    gap: 4,
  },
  passwordField: {
    marginTop: 12,
  },
  label: {
    fontFamily: fonts.heading,
    fontSize: 12,
    lineHeight: 16,
    color: colors.text,
  },
  inputContainer: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 15,
    borderRadius: 12,
    backgroundColor: "#F5F3F3",
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 12,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    color: colors.text,
  },
  mailIcon: {
    width: 14,
    height: 11,
    borderWidth: 1.5,
    borderColor: colors.muted,
    borderRadius: 2,
    overflow: "hidden",
  },
  mailFlap: {
    width: 9,
    height: 9,
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: colors.muted,
    position: "absolute",
    top: -6,
    left: 1,
    transform: [{ rotate: "45deg" }],
  },
  lockIcon: {
    width: 14,
    height: 16,
    alignItems: "center",
  },
  lockLoop: {
    width: 7,
    height: 7,
    borderWidth: 1.5,
    borderColor: colors.muted,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  lockBody: {
    width: 11,
    height: 10,
    marginTop: -2,
    borderWidth: 1.5,
    borderColor: colors.muted,
    borderRadius: 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F5F3F3",
  },
  keyhole: {
    width: 2,
    height: 3,
    borderRadius: 1,
    backgroundColor: colors.muted,
  },
  eyeIcon: {
    width: 13,
    height: 13,
    borderWidth: 1.5,
    borderColor: colors.muted,
    borderTopLeftRadius: 9,
    borderBottomRightRadius: 9,
    transform: [{ rotate: "45deg" }],
    alignItems: "center",
    justifyContent: "center",
  },
  eyePupil: {
    width: 5,
    height: 5,
    borderWidth: 1,
    borderColor: colors.muted,
    borderRadius: 3,
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    minHeight: 22,
    marginTop: 14,
  },
  remember: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 7,
    backgroundColor: "#EAE7E7",
  },
  rememberText: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.text,
  },
  forgotPassword: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: "#BB3900",
  },
  loginButton: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.primary,
    width: "100%",
  },
  loginButtonText: {
    fontFamily: fonts.heading,
    fontSize: 15,
    color: colors.surface,
  },
  arrowIcon: {
    width: 13,
    height: 14,
    justifyContent: "center",
  },
  arrowLine: {
    height: 1.5,
    width: 12,
    backgroundColor: colors.surface,
  },
  arrowHead: {
    position: "absolute",
    right: 1,
    width: 7,
    height: 7,
    borderRightWidth: 1.5,
    borderTopWidth: 1.5,
    borderColor: colors.surface,
    transform: [{ rotate: "45deg" }],
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 20,
    marginBottom: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#F0E8E2",
  },
  dividerText: {
    fontFamily: fonts.heading,
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0.5,
    color: colors.muted,
  },
  guestButton: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
  guestButtonText: {
    flexShrink: 1,
    fontFamily: fonts.heading,
    fontSize: 14,
    textAlign: "center",
    color: "#BB3900",
  },
  bagIcon: {
    width: 14,
    height: 17,
    alignItems: "center",
  },
  bagHandle: {
    width: 6,
    height: 7,
    borderWidth: 1.5,
    borderColor: "#BB3900",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  bagBody: {
    width: 13,
    height: 12,
    marginTop: -3,
    borderWidth: 1.5,
    borderColor: "#BB3900",
    borderRadius: 1,
  },
  guestNotice: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginTop: 20,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "#F5F3F3",
  },
  infoIcon: {
    width: 14,
    height: 14,
    marginTop: 2,
    borderWidth: 1.2,
    borderColor: "#966000",
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  infoIconText: {
    fontFamily: fonts.heading,
    fontSize: 10,
    lineHeight: 12,
    color: "#966000",
  },
  guestNoticeBody: {
    flex: 1,
    gap: 6,
  },
  guestNoticeTitle: {
    fontFamily: fonts.heading,
    fontSize: 10,
    lineHeight: 15,
    color: "#966000",
  },
  guestNoticeText: {
    fontFamily: fonts.body,
    fontSize: 10,
    lineHeight: 17,
    color: "#66524A",
  },
  signup: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    marginTop: 26,
    marginBottom: 12,
  },
  signupText: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.muted,
  },
  signupLink: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: "#BB3900",
  },
});
