import { Link } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProfileIcon from "../components/ProfileIcon";
import { colors, fonts } from "../constants/theme";
import { profile, profileSections, profileShortcuts } from "../data/profile";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.frame}>
        <View style={styles.header}>
          <Link href="/home" asChild>
            <Pressable
              style={styles.backButton}
              accessibilityLabel="Voltar ao início"
            >
              <ProfileIcon name="back" size={20} />
            </Pressable>
          </Link>
          <Text style={styles.headerTitle} accessibilityRole="header">
            Perfil
          </Text>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <Image
                source={profile.avatar}
                style={styles.avatar}
                resizeMode="cover"
                accessibilityLabel={`Foto de ${profile.name}`}
              />
              <View style={styles.cameraBadge} accessible={false}>
                <ProfileIcon name="camera" color={colors.surface} size={13} />
              </View>
            </View>
            <View style={styles.identity}>
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.contact}>{profile.phone}</Text>
              <Text style={styles.contact}>{profile.email}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle} accessibilityRole="header">
              ATALHOS RÁPIDOS
            </Text>
            <View style={styles.shortcuts}>
              {profileShortcuts.map((shortcut) => (
                <View key={shortcut.id} style={styles.shortcut}>
                  <View
                    style={[
                      styles.shortcutIcon,
                      { backgroundColor: shortcut.backgroundColor },
                    ]}
                  >
                    <ProfileIcon
                      name={shortcut.icon}
                      color={shortcut.color}
                      size={21}
                    />
                  </View>
                  <Text style={styles.shortcutLabel}>{shortcut.label}</Text>
                  <Text
                    style={[
                      styles.shortcutValue,
                      shortcut.id !== "balance" && styles.green,
                    ]}
                  >
                    {shortcut.value}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {profileSections.map((section) => (
            <View key={section.id} style={styles.section}>
              <Text style={styles.sectionTitle} accessibilityRole="header">
                {section.title}
              </Text>
              <View style={styles.menuCard}>
                {section.items.map((item) => (
                  <View key={item.id} style={styles.menuRow}>
                    <View style={styles.menuIcon}>
                      <ProfileIcon name={item.icon} size={19} />
                    </View>
                    <View style={styles.menuBody}>
                      <View style={styles.menuHeading}>
                        <Text style={styles.menuTitle}>{item.title}</Text>
                        {item.badge && (
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>{item.badge}</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.menuDescription}>
                        {item.description}
                      </Text>
                    </View>
                    <View style={styles.chevron} accessible={false} />
                  </View>
                ))}
              </View>
            </View>
          ))}

          <Link href="/login" replace asChild>
            <Pressable style={styles.logoutButton}>
              <ProfileIcon name="logout" color="#DE1515" size={18} />
              <Text style={styles.logoutText}>Sair da Conta</Text>
            </Pressable>
          </Link>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  frame: {
    flex: 1,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    backgroundColor: colors.background,
  },
  header: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingHorizontal: 10,
    backgroundColor: colors.surface,
  },
  backButton: {
    width: 36,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: fonts.heading,
    fontSize: 17,
    color: colors.text,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 28,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    borderRadius: 24,
    backgroundColor: colors.surface,
    boxShadow: "0 3px 8px rgba(125, 66, 30, 0.04)",
  },
  avatarContainer: {
    width: 66,
    height: 66,
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 33,
    borderWidth: 2,
    borderColor: "#FFE4D4",
    backgroundColor: "#FFE4D4",
  },
  cameraBadge: {
    position: "absolute",
    right: -3,
    bottom: -2,
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.surface,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  identity: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  name: {
    fontFamily: fonts.heading,
    fontSize: 18,
    lineHeight: 24,
    color: colors.text,
  },
  contact: {
    fontFamily: fonts.body,
    fontSize: 11,
    lineHeight: 16,
    color: colors.muted,
  },
  section: {
    marginTop: 22,
    gap: 8,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.5,
    color: colors.muted,
    paddingHorizontal: 3,
  },
  shortcuts: {
    flexDirection: "row",
    gap: 8,
  },
  shortcut: {
    width: 82,
    flexShrink: 1,
    minWidth: 0,
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: colors.surface,
  },
  shortcutIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  shortcutLabel: {
    fontFamily: fonts.heading,
    fontSize: 10,
    lineHeight: 14,
    color: colors.text,
    textAlign: "center",
  },
  shortcutValue: {
    fontFamily: fonts.heading,
    fontSize: 11,
    lineHeight: 15,
    color: colors.text,
  },
  green: {
    color: "#00884D",
  },
  menuCard: {
    paddingVertical: 4,
    borderRadius: 24,
    backgroundColor: colors.surface,
  },
  menuRow: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F5F3F3",
    alignItems: "center",
    justifyContent: "center",
  },
  menuBody: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  menuHeading: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 5,
  },
  menuTitle: {
    flexShrink: 1,
    fontFamily: fonts.heading,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text,
  },
  menuDescription: {
    fontFamily: fonts.body,
    fontSize: 10,
    lineHeight: 15,
    color: colors.muted,
  },
  badge: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: "#FFF0E8",
  },
  badgeText: {
    fontFamily: fonts.heading,
    fontSize: 8,
    lineHeight: 11,
    color: colors.primary,
  },
  chevron: {
    width: 6,
    height: 6,
    borderTopWidth: 1.2,
    borderRightWidth: 1.2,
    borderColor: colors.muted,
    transform: [{ rotate: "45deg" }],
  },
  logoutButton: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 26,
    padding: 12,
    borderRadius: 15,
    backgroundColor: "#FEECE8",
  },
  logoutText: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: "#DE1515",
  },
});
