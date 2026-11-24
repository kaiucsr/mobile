import { Image, ScrollView, StyleSheet, Text, View } from "react-native"
import Screen from "../components/Screen"
import SearchField from "../components/SearchField"
import { colors, fonts } from "../constants/theme"
import { pizzariaMenu } from "../data/pizzariaMenu"

export default function RestaurantScreen() {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.heading, styles.headerTitle]}>
          Cardápio do restaurante
        </Text>
        <Image
          source={require("../assets/comeai-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <Image
        source={require("../assets/pizzaria/capa.png")}
        style={styles.cover}
        resizeMode="cover"
        accessibilityLabel="Pizza no forno a lenha"
      />
      <View style={styles.info}>
        <View style={styles.between}>
          <View style={styles.identity}>
            <Text style={styles.identityText}>🍕 ZÉ</Text>
          </View>
          <Text style={styles.badge}>● Aberto</Text>
        </View>
        <Text
          style={styles.title}
          accessibilityRole="header"
        >
          Pizzaria do Zé
        </Text>
        <Text style={styles.muted}>
          Tradição italiana e massa de longa fermentação
        </Text>
        <View style={styles.facts}>
          <Text style={styles.rating}>★ 4.8 (1.2k)</Text>
          <Text style={styles.muted}>25–40 min</Text>
          <Text style={styles.muted}>Entrega R$ 5,00</Text>
        </View>
        <Text style={styles.muted}>
          Rua das Pizzas, 726 • Centro, Patos - PB
        </Text>
      </View>
      <View style={styles.tabs}>
        <Text style={[styles.heading, styles.orange]}>Cardápio</Text>
        <Text style={styles.muted}>Avaliações</Text>
        <Text style={styles.muted}>Sobre</Text>
      </View>
      <View style={styles.search}>
        <SearchField placeholder="Buscar no cardápio..." />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {["Pizzas", "Bebidas", "Sobremesas", "Acompanhamentos", "Combos"].map(
          (name, index) => (
            <View
              key={name}
              style={[styles.pill, index === 0 && styles.activePill]}
            >
              <Text style={[styles.text, index === 0 && styles.white]}>
                {name}
              </Text>
            </View>
          )
        )}
      </ScrollView>
      <View style={styles.section}>
        <View style={styles.between}>
          <Text
            style={styles.heading}
            accessibilityRole="header"
          >
            Pizzas tradicionais
          </Text>
          <Text style={styles.muted}>3 itens</Text>
        </View>
        {pizzariaMenu.map((item) => (
          <View
            key={item.id}
            style={styles.item}
          >
            <View style={styles.itemBody}>
              <Text style={[styles.heading, styles.itemTitle]}>
                {item.name}
              </Text>
              <Text style={styles.muted}>{item.description}</Text>
              <Text style={[styles.heading, styles.orange, styles.price]}>
                {item.price}
              </Text>
            </View>
            <View style={styles.itemPhoto}>
              <Image
                source={item.image}
                style={styles.itemImage}
                resizeMode="cover"
                accessibilityLabel={item.name}
              />
              <Text
                style={styles.plus}
                accessibilityLabel="Adicionar item"
              >
                +
              </Text>
            </View>
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        <Text style={styles.bagTitle}>Sacola • 1 item</Text>
        <View style={styles.between}>
          <Text style={styles.bagText}>Pizza de Calabresa</Text>
          <Text style={styles.bagText}>R$ 38,90</Text>
        </View>
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  between: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8
  },
  heading: {
    fontFamily: fonts.heading,
    fontSize: 19,
    color: colors.text
  },
  badge: {
    fontFamily: fonts.heading,
    color: "#238151",
    fontSize: 12,
    backgroundColor: "#EFF9F1",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10
  },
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
  orange: {
    color: colors.primary
  },
  pill: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: colors.surface
  },
  activePill: {
    backgroundColor: colors.primary
  },
  text: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 20,
    color: colors.text
  },
  white: {
    color: "#FFFFFF"
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
    gap: 14
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    backgroundColor: colors.surface
  },
  headerTitle: {
    flex: 1,
    fontSize: 16
  },
  logo: {
    width: 32,
    height: 32
  },
  cover: {
    width: "100%",
    height: 190
  },
  info: {
    backgroundColor: colors.surface,
    padding: 20,
    gap: 10
  },
  identity: {
    backgroundColor: "#FFF0E6",
    padding: 14,
    borderRadius: 16
  },
  identityText: {
    fontFamily: fonts.heading,
    color: colors.primary,
    fontSize: 20
  },
  facts: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 12
  },
  rating: {
    color: "#986000",
    fontFamily: fonts.heading,
    fontSize: 13
  },
  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 18,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: "#F3EAE3"
  },
  search: {
    padding: 16
  },
  categories: {
    paddingHorizontal: 16,
    gap: 8
  },
  item: {
    flexDirection: "row",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.surface
  },
  itemBody: {
    flex: 1,
    gap: 8
  },
  itemTitle: {
    fontSize: 17
  },
  price: {
    fontSize: 17,
    marginTop: 4
  },
  itemPhoto: {
    width: 96,
    height: 110
  },
  itemImage: {
    width: "100%",
    height: "100%",
    borderRadius: 14
  },
  plus: {
    position: "absolute",
    right: 4,
    bottom: 4,
    backgroundColor: colors.primary,
    color: "#FFFFFF",
    width: 32,
    height: 32,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 24
  },
  footer: {
    backgroundColor: colors.primary,
    margin: 12,
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    gap: 4
  },
  bagTitle: {
    fontFamily: fonts.heading,
    color: "#FFFFFF",
    fontSize: 16
  },
  bagText: {
    fontFamily: fonts.body,
    color: "#FFFFFF",
    fontSize: 12
  }
})
