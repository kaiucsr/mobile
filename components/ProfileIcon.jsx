import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";

/** @param {{ name: string, size?: number, color?: string }} props */
export default function ProfileIcon({ name, size = 20, color = colors.text }) {
  /** @param {import('react-native').ViewStyle} style */
  function outline(style) {
    return <View style={[styles.stroke, style, { borderColor: color }]} />;
  }

  /** @param {import('react-native').ViewStyle} style */
  function line(style) {
    return <View style={[styles.line, style, { backgroundColor: color }]} />;
  }

  function drawing() {
    switch (name) {
      case "back":
        return (
          <>
            {line(styles.backShaft)}
            {outline(styles.backHead)}
          </>
        );
      case "user":
        return (
          <>
            {outline(styles.userHead)}
            {outline(styles.userBody)}
          </>
        );
      case "pin":
        return (
          <>
            {outline(styles.pin)}
            {outline(styles.pinCenter)}
          </>
        );
      case "card":
        return (
          <>
            {outline(styles.card)}
            {line(styles.cardStripe)}
            {line(styles.cardDetail)}
          </>
        );
      case "bell":
        return (
          <>
            {line(styles.bellTop)}
            {outline(styles.bell)}
            {line(styles.bellBase)}
            {outline(styles.bellClapper)}
          </>
        );
      case "shield":
        return outline(styles.shield);
      case "help":
        return (
          <>
            {outline(styles.help)}
            <Text style={[styles.question, { color }]}>?</Text>
          </>
        );
      case "ticket":
        return (
          <>
            {outline(styles.ticket)}
            {line(styles.ticketDashTop)}
            {line(styles.ticketDashBottom)}
          </>
        );
      case "wallet":
        return (
          <>
            {outline(styles.wallet)}
            {outline(styles.walletPocket)}
            {line(styles.walletDot)}
          </>
        );
      case "reward":
        return (
          <>
            {outline(styles.medal)}
            {outline(styles.medalCenter)}
            {outline(styles.medalRibbon)}
          </>
        );
      case "camera":
        return (
          <>
            {outline(styles.cameraTop)}
            {outline(styles.camera)}
            {outline(styles.cameraLens)}
          </>
        );
      case "logout":
        return (
          <>
            {outline(styles.door)}
            {line(styles.logoutShaft)}
            {outline(styles.logoutHead)}
          </>
        );
      default:
        return null;
    }
  }

  return (
    <View
      style={{ width: size, height: size }}
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View
        style={[
          styles.canvas,
          {
            left: (size - 20) / 2,
            top: (size - 20) / 2,
            transform: [{ scale: size / 20 }],
          },
        ]}
      >
        {drawing()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { position: "absolute", width: 20, height: 20 },
  stroke: { position: "absolute", borderWidth: 1.5 },
  line: { position: "absolute", height: 1.5 },
  backShaft: { left: 3, top: 9.25, width: 14 },
  backHead: {
    left: 3, top: 5.5, width: 8, height: 8,
    borderTopWidth: 0, borderRightWidth: 0,
    transform: [{ rotate: "45deg" }],
  },
  userHead: { left: 7, top: 2, width: 6, height: 6, borderRadius: 3 },
  userBody: {
    left: 3.5, top: 11, width: 13, height: 7,
    borderTopLeftRadius: 7, borderTopRightRadius: 7, borderBottomWidth: 1.5,
  },
  pin: {
    left: 4.5, top: 2.5, width: 11, height: 14,
    borderTopLeftRadius: 8, borderTopRightRadius: 8,
    borderBottomLeftRadius: 8, borderBottomRightRadius: 1,
    transform: [{ rotate: "45deg" }],
  },
  pinCenter: { left: 8, top: 6, width: 4, height: 4, borderRadius: 2 },
  card: { left: 2, top: 4, width: 16, height: 12, borderRadius: 2 },
  cardStripe: { left: 3, top: 7.5, width: 14, height: 2.5 },
  cardDetail: { left: 5, top: 12.5, width: 4 },
  bellTop: { left: 9.25, top: 1, width: 1.5, height: 3 },
  bell: {
    left: 5, top: 3.5, width: 10, height: 11,
    borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomWidth: 0,
  },
  bellBase: { left: 3, top: 14, width: 14 },
  bellClapper: {
    left: 8, top: 15, width: 4, height: 3, borderTopWidth: 0,
    borderBottomLeftRadius: 3, borderBottomRightRadius: 3,
  },
  shield: {
    left: 4, top: 2, width: 12, height: 16,
    borderTopLeftRadius: 3, borderTopRightRadius: 3,
    borderBottomLeftRadius: 10, borderBottomRightRadius: 10,
  },
  help: { left: 3, top: 3, width: 14, height: 14, borderRadius: 2 },
  question: { position: "absolute", left: 6.5, top: 2, fontSize: 13, fontWeight: "600" },
  ticket: {
    left: 2, top: 5, width: 16, height: 10, borderRadius: 2,
    transform: [{ rotate: "-7deg" }],
  },
  ticketDashTop: { left: 11, top: 7, width: 1.5, height: 2 },
  ticketDashBottom: { left: 11, top: 11, width: 1.5, height: 2 },
  wallet: { left: 3, top: 4, width: 14, height: 13, borderRadius: 3 },
  walletPocket: { left: 10, top: 8, width: 8, height: 5, borderRadius: 2 },
  walletDot: { left: 12.5, top: 9.75, width: 1.5, height: 1.5, borderRadius: 1 },
  medal: { left: 4, top: 1, width: 12, height: 12, borderRadius: 6 },
  medalCenter: { left: 7.5, top: 4.5, width: 5, height: 5, borderRadius: 2.5 },
  medalRibbon: {
    left: 6, top: 9, width: 8, height: 8,
    borderTopWidth: 0, borderLeftWidth: 0,
    transform: [{ rotate: "45deg" }],
  },
  cameraTop: {
    left: 6, top: 3, width: 8, height: 5,
    borderTopLeftRadius: 2, borderTopRightRadius: 2, borderBottomWidth: 0,
  },
  camera: { left: 2, top: 6, width: 16, height: 11, borderRadius: 3 },
  cameraLens: { left: 7, top: 8.5, width: 6, height: 6, borderRadius: 3 },
  door: {
    left: 3, top: 3, width: 8, height: 14,
    borderRightWidth: 0, borderRadius: 1,
  },
  logoutShaft: { left: 8, top: 9.25, width: 10 },
  logoutHead: {
    left: 12, top: 6.5, width: 6, height: 6,
    borderLeftWidth: 0, borderBottomWidth: 0,
    transform: [{ rotate: "45deg" }],
  },
});
