import { Image, ScrollView, StyleSheet, Text, View } from "react-native"
import Screen from "../components/Screen"
import RestaurantCard from "../components/RestaurantCard"
import SearchField from "../components/SearchField"
import { colors, fonts } from "../constants/theme"
import { restaurants } from "../data/restaurants"

const categories = [
  ["🍕", "Pizzas"],
  ["🍔", "Burgers"],
  ["🍨", "Açaí"],
  ["🍰", "Doces"],
  ["🥤", "Bebidas"],
  ["🥪", "Lanches"]
]

export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Image
          source={require("../assets/comeai-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.brand}>
          <Text style={styles.title}>ComeAí</Text>
          <Text style={styles.muted}>Patos - PB</Text>
        </View>
        <Text style={styles.muted}>Olá!</Text>
      </View>
      <View style={styles.top}>
        <SearchField placeholder="Buscar restaurante, prato..." />
        <View style={styles.banner}>
          <Text style={styles.highlight}>DESTAQUE DO DIA</Text>
          <Text style={styles.bannerTitle}>
            Grandes sabores,{"\n"}perto de você!
          </Text>
          <Text style={styles.bannerText}>
            Aproveite frete grátis em pedidos selecionados hoje.
          </Text>
          <View style={styles.between}>
            <Text style={styles.order}>Pedir agora</Text>
            <Image
              source={require("../assets/pizza-banner.png")}
              style={styles.pizza}
              resizeMode="cover"
              accessibilityLabel="Pizza artesanal"
            />
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <Text
          style={styles.heading}
          accessibilityRole="header"
        >
          Categorias
        </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {categories.map(([icon, label], index) => (
          <View
            key={label}
            style={[styles.category, index === 0 && styles.activePill]}
          >
            <Text style={styles.categoryIcon}>{icon}</Text>
            <Text style={[styles.muted, index === 0 && styles.white]}>
              {label}
            </Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.section}>
        <Text
          style={styles.heading}
          accessibilityRole="header"
        >
          Restaurantes próximos <Text style={styles.green}>●</Text>
        </Text>
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.text
  },
  muted: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 19,
    color: colors.muted
  },
  between: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
    gap: 14
  },
  heading: {
    fontFamily: fonts.heading,
    fontSize: 19,
    color: colors.text
  },
  activePill: {
    backgroundColor: colors.primary
  },
  white: {
    color: "#FFFFFF"
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.surface
  },
  logo: {
    width: 44,
    height: 44
  },
  brand: {
    flex: 1
  },
  top: {
    padding: 16,
    gap: 14
  },
  banner: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    padding: 24,
    gap: 10
  },
  highlight: {
    color: "#FFFFFF",
    fontFamily: fonts.heading,
    fontSize: 11,
    letterSpacing: 1
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontFamily: fonts.heading,
    fontSize: 26,
    lineHeight: 32
  },
  bannerText: {
    color: "#FFFFFF",
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20
  },
  order: {
    backgroundColor: "#FFFFFF",
    color: colors.primary,
    fontFamily: fonts.heading,
    padding: 12,
    borderRadius: 12,
    fontSize: 14
  },
  pizza: {
    width: 82,
    height: 82,
    borderRadius: 41
  },
  categories: {
    paddingHorizontal: 16,
    paddingTop: 14,
    gap: 10
  },
  category: {
    backgroundColor: colors.surface,
    width: 76,
    paddingVertical: 12,
    borderRadius: 18,
    alignItems: "center",
    gap: 6
  },
  categoryIcon: {
    fontSize: 28
  },
  green: {
    color: "#2E9B63",
    fontSize: 13
  }
})
