import { Image, StyleSheet, Text, View } from "react-native"
import { colors, fonts } from "../constants/theme"

/** @param {{ restaurant: (typeof import('../data/restaurants').restaurants)[number] }} props */
export default function RestaurantCard({ restaurant }) {
  return (
    <View style={styles.card}>
      <View style={styles.photo}>
        <Image
          source={restaurant.image}
          accessibilityLabel={restaurant.imageAlt}
          style={[
            styles.image,
            restaurant.id === "burger-real" && styles.burger
          ]}
          resizeMode="cover"
        />
        <View style={styles.top}>
          <Text style={styles.badge}>● Aberto</Text>
          <Text style={styles.heart}>♡</Text>
        </View>
        <Text style={styles.tag}>{restaurant.tag}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.between}>
          <Text
            style={[styles.heading, styles.name]}
            numberOfLines={1}
          >
            {restaurant.name}
          </Text>
          <Text style={styles.rating}>★ {restaurant.rating}</Text>
        </View>
        <Text
          style={styles.muted}
          numberOfLines={1}
        >
          {restaurant.description}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.muted}>{restaurant.deliveryTime}</Text>
          <Text style={[styles.muted, restaurant.freeDelivery && styles.green]}>
            • {restaurant.deliveryFee}
          </Text>
          <Text style={styles.muted}>• {restaurant.distance || "850 m"}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    fontFamily: fonts.heading,
    color: "#238151",
    fontSize: 12,
    backgroundColor: "#EFF9F1",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10
  },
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
  muted: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 19,
    color: colors.muted
  },
  card: {
    padding: 12,
    borderRadius: 24,
    backgroundColor: colors.surface
  },
  photo: {
    height: 160,
    borderRadius: 16,
    overflow: "hidden"
  },
  image: {
    width: "100%",
    height: "100%"
  },
  burger: {
    transform: [{ scale: 1.42 }]
  },
  top: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  heart: {
    fontSize: 26,
    color: colors.muted,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    width: 36,
    height: 36,
    textAlign: "center"
  },
  tag: {
    position: "absolute",
    bottom: 10,
    left: 10,
    color: "#FFFFFF",
    backgroundColor: "#47372B",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    fontSize: 11
  },
  body: {
    paddingTop: 12,
    gap: 6
  },
  name: {
    flex: 1,
    fontSize: 18
  },
  rating: {
    color: "#855000",
    backgroundColor: "#FFF0DF",
    padding: 6,
    borderRadius: 10,
    fontWeight: "700"
  },
  meta: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  green: {
    color: "#238151"
  }
})
