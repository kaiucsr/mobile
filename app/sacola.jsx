import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { colors, fonts } from "../constants/theme";

/**
 * TELA 1: SACOLA E CHECKOUT
 * Esta tela representa a sacola de compras de uma pizzaria.
 * Organizada em cards didáticos com informações de produto, bebidas, endereço,
 * formas de pagamento, cupom de desconto e resumo de valores.
 */
export default function SacolaScreen() {
  // Estado simples para controlar a quantidade de pizzas (didático)
  const [quantidade, setQuantidade] = useState(1);

  // Estado simples para selecionar a forma de pagamento ativa
  const [pagamentoSelecionado, setPagamentoSelecionado] = useState("pix");

  // Preço unitário da pizza e taxas fixas
  const precoUnitario = 44.9;
  const taxaEntrega = 5.0;
  const desconto = 5.0;

  // Cálculos automáticos do subtotal e total conforme a quantidade
  const subtotal = quantidade * precoUnitario;
  const total = subtotal + taxaEntrega - desconto;

  // Função didática para formatar números no padrão brasileiro de moeda (R$ 0,00)
  function formatarPreco(valor) {
    return `R$ ${valor.toFixed(2).replace(".", ",")}`;
  }

  // Funções simples para aumentar e diminuir a quantidade
  function diminuirQuantidade() {
    if (quantidade > 1) {
      setQuantidade(quantidade - 1);
    }
  }

  function aumentarQuantidade() {
    setQuantidade(quantidade + 1);
  }

  return (
    <Screen>
      {/* 1. CABEÇALHO DA TELA */}
      <View style={styles.header}>
        {/* Botão de voltar (apenas visual, sem navegação) */}
        <Pressable style={styles.backButton} accessibilityLabel="Voltar">
          <Text style={styles.backArrow}>←</Text>
        </Pressable>

        {/* Título da tela */}
        <Text style={styles.headerTitle}>Sacola E Checkout</Text>

        {/* Logo / Ícone da marca ComeAí no canto direito */}
        <Image
          source={require("../assets/comeai-logo.png")}
          style={styles.brandIcon}
          resizeMode="contain"
          accessibilityLabel="Logo ComeAí"
        />
      </View>

      <View style={styles.container}>
        {/* 2. CARD DO PRODUTO PRINCIPAL ADICIONADO À SACOLA */}
        <View style={styles.card}>
          <View style={styles.productRow}>
            {/* Foto da pizza */}
            <Image
              source={require("../assets/pizzaria/calabresa.png")}
              style={styles.productImage}
              resizeMode="cover"
              accessibilityLabel="Pizza de Calabresa"
            />

            {/* Informações da pizza */}
            <View style={styles.productInfo}>
              <View style={styles.productTitleRow}>
                <Text style={styles.productName}>Pizza de Calabresa</Text>
                {/* Ícone de lixeira (apenas visual) */}
                <Text style={styles.trashIcon} accessibilityLabel="Remover item">🗑</Text>
              </View>

              <Text style={styles.productDescription} numberOfLines={1}>
                Tamanho Grande (8 fatias) • Borda...
              </Text>

              {/* Tag de observação do pedido */}
              <View style={styles.tagObs}>
                <Text style={styles.tagObsText}>* &quot;Sem cebola&quot;</Text>
              </View>

              {/* Linha com preço e controle de quantidade */}
              <View style={styles.priceRow}>
                <Text style={styles.productPrice}>{formatarPreco(subtotal)}</Text>

                {/* Controles visuais para diminuir e aumentar quantidade */}
                <View style={styles.stepper}>
                  <Pressable
                    style={styles.stepperButton}
                    onPress={diminuirQuantidade}
                    accessibilityLabel="Diminuir quantidade"
                  >
                    <Text style={styles.stepperActionText}>−</Text>
                  </Pressable>

                  <Text style={styles.stepperValue}>{quantidade}</Text>

                  <Pressable
                    style={[styles.stepperButton, styles.stepperAddButton]}
                    onPress={aumentarQuantidade}
                    accessibilityLabel="Aumentar quantidade"
                  >
                    <Text style={styles.stepperAddText}>+</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* 3. SEÇÃO DE SUGESTÕES DE BEBIDAS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🍹 Que tal uma bebida gelada?</Text>
          <Text style={styles.sectionSubtitle}>Ofertas</Text>
        </View>

        {/* Lista horizontal de bebidas */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.drinksContainer}
        >
          {/* Sugestão 1: Coca-Cola */}
          <View style={styles.drinkCard}>
            <View style={[styles.drinkCan, styles.cocaCan]}>
              <Text style={styles.canText}>Coke</Text>
            </View>
            <View style={styles.drinkInfo}>
              <Text style={styles.drinkName}>Coca-Cola Lata</Text>
              <Text style={styles.drinkDetail}>350ml gelada</Text>
              <View style={styles.drinkBottom}>
                <Text style={styles.drinkPrice}>R$ 6,00</Text>
                <View style={styles.drinkPlusBadge}>
                  <Text style={styles.drinkPlusText}>+</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Sugestão 2: Guaraná Antarctica */}
          <View style={styles.drinkCard}>
            <View style={[styles.drinkCan, styles.guaranaCan]}>
              <Text style={styles.canText}>Guar</Text>
            </View>
            <View style={styles.drinkInfo}>
              <Text style={styles.drinkName}>Guaraná Lata</Text>
              <Text style={styles.drinkDetail}>Lata 350ml</Text>
              <View style={styles.drinkBottom}>
                <Text style={styles.drinkPrice}>R$ 6,00</Text>
                <View style={styles.drinkPlusBadge}>
                  <Text style={styles.drinkPlusText}>+</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* 4. CARD DE ENDEREÇO DE ENTREGA */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <View style={styles.titleWithIcon}>
              <Text style={styles.titleIcon}>📍</Text>
              <Text style={styles.cardTitle}>Endereço de Entrega</Text>
            </View>
            <Pressable>
              <Text style={styles.orangeLink}>Alterar</Text>
            </Pressable>
          </View>

          <View style={styles.addressBody}>
            {/* Ícone de casa */}
            <View style={styles.homeIconContainer}>
              <Text style={styles.homeEmoji}>🏠</Text>
            </View>

            {/* Dados do endereço */}
            <View style={styles.addressInfo}>
              <View style={styles.addressBadgeRow}>
                <Text style={styles.addressName}>Casa</Text>
                <View style={styles.defaultBadge}>
                  <Text style={styles.defaultBadgeText}>Padrão</Text>
                </View>
              </View>
              <Text style={styles.addressText}>
                Rua Exemplo, 123 - Centro{"\n"}Catolé do Rocha - PB • Apto 102
              </Text>
            </View>
          </View>
        </View>

        {/* 5. SEÇÃO DE FORMAS DE PAGAMENTO */}
        <View style={styles.card}>
          <View style={styles.titleWithIcon}>
            <Text style={styles.titleIcon}>💳</Text>
            <Text style={styles.cardTitle}>Forma de Pagamento</Text>
          </View>

          {/* Opção 1: Pix (selecionada) */}
          <Pressable
            style={[
              styles.paymentOption,
              pagamentoSelecionado === "pix" && styles.paymentOptionSelected,
            ]}
            onPress={() => setPagamentoSelecionado("pix")}
          >
            <View style={[styles.paymentIconBadge, styles.pixBadge]}>
              <Text style={styles.pixIconText}>💠</Text>
            </View>
            <View style={styles.paymentInfo}>
              <View style={styles.paymentTitleRow}>
                <Text style={styles.paymentName}>Pix</Text>
                <View style={styles.fastBadge}>
                  <Text style={styles.fastBadgeText}>Mais rápido</Text>
                </View>
              </View>
              <Text style={styles.paymentDesc}>
                Aprovação imediata via QR Code ou Copia e Cola
              </Text>
            </View>
            {/* Seletor visual (Radio button) */}
            <View style={styles.radioOuter}>
              {pagamentoSelecionado === "pix" && <View style={styles.radioInner} />}
            </View>
          </Pressable>

          {/* Opção 2: Cartão no Aplicativo */}
          <Pressable
            style={[
              styles.paymentOption,
              pagamentoSelecionado === "cartao" && styles.paymentOptionSelected,
            ]}
            onPress={() => setPagamentoSelecionado("cartao")}
          >
            <View style={[styles.paymentIconBadge, styles.cardBadge]}>
              <Text style={styles.cardIconText}>💳</Text>
            </View>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentName}>
                Cartão no App <Text style={styles.paymentMuted}>Mastercard **** 4289</Text>
              </Text>
              <Text style={styles.paymentDesc}>Crédito ou débito online</Text>
            </View>
            <View style={styles.radioOuter}>
              {pagamentoSelecionado === "cartao" && <View style={styles.radioInner} />}
            </View>
          </Pressable>

          {/* Opção 3: Pagamento na Entrega */}
          <Pressable
            style={[
              styles.paymentOption,
              pagamentoSelecionado === "entrega" && styles.paymentOptionSelected,
            ]}
            onPress={() => setPagamentoSelecionado("entrega")}
          >
            <View style={[styles.paymentIconBadge, styles.cashBadge]}>
              <Text style={styles.cashIconText}>💵</Text>
            </View>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentName}>Pagar na Entrega</Text>
              <Text style={styles.paymentDesc}>Dinheiro (troco) ou Maquininha</Text>
            </View>
            <View style={styles.radioOuter}>
              {pagamentoSelecionado === "entrega" && <View style={styles.radioInner} />}
            </View>
          </Pressable>
        </View>

        {/* 6. CAMPO DE CUPOM DE DESCONTO */}
        <View style={styles.couponCard}>
          <Text style={styles.couponIcon}>🎟️</Text>
          <View style={styles.couponInfo}>
            <View style={styles.couponTitleRow}>
              <Text style={styles.couponCode}>COMEAI5</Text>
              <View style={styles.appliedBadge}>
                <Text style={styles.appliedBadgeText}>Aplicado</Text>
              </View>
            </View>
            <Text style={styles.couponSavings}>
              Economia de R$ 5,00 na taxa de entrega
            </Text>
          </View>
          <Pressable>
            <Text style={styles.removeCouponText}>Remover</Text>
          </Pressable>
        </View>

        {/* 7. RESUMO DOS VALORES */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumo dos Valores</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal dos itens</Text>
            <Text style={styles.summaryValue}>{formatarPreco(subtotal)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Taxa de entrega ⓘ</Text>
            <Text style={styles.summaryValue}>R$ 5,00</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, styles.greenText]}>
              🛍️ Desconto ComeAí
            </Text>
            <Text style={[styles.summaryValue, styles.greenText]}>- R$ 5,00</Text>
          </View>

          {/* Linha divisória */}
          <View style={styles.divider} />

          {/* Linha do total final */}
          <View style={styles.totalRow}>
            <View>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalSub}>Com taxas inclusas</Text>
            </View>
            <Text style={styles.totalValue}>{formatarPreco(total)}</Text>
          </View>
        </View>

        {/* 8. BOTÃO CONFIRMAR E FAZER PEDIDO (Apenas visual, sem navegação) */}
        <Pressable style={styles.confirmButton}>
          <View style={styles.confirmButtonLeft}>
            <Text style={styles.confirmButtonBag}>🛍</Text>
            <Text style={styles.confirmButtonText}>Confirmar e Fazer Pedido</Text>
          </View>
          <Text style={styles.confirmButtonPrice}>{formatarPreco(total)}</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

/**
 * ESTILIZAÇÃO DA TELA
 * Utiliza StyleSheet.create() com flexbox e a paleta oficial em theme.js
 */
const styles = StyleSheet.create({
  // Cabeçalho superior
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: "#F4ECE4",
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
    backgroundColor: "#F8F4F0",
  },
  backArrow: {
    fontSize: 20,
    color: colors.text,
    fontWeight: "bold",
  },
  headerTitle: {
    fontFamily: fonts.heading,
    fontSize: 17,
    color: colors.text,
  },
  brandIcon: {
    width: 32,
    height: 32,
  },

  // Espaçamento geral do corpo
  container: {
    padding: 14,
    gap: 12,
  },

  // Estilo padrão dos cartões brancos
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 14,
    gap: 12,
  },

  // Produto na sacola
  productRow: {
    flexDirection: "row",
    gap: 12,
  },
  productImage: {
    width: 78,
    height: 78,
    borderRadius: 14,
  },
  productInfo: {
    flex: 1,
    gap: 4,
  },
  productTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  productName: {
    fontFamily: fonts.heading,
    fontSize: 15,
    color: colors.text,
  },
  trashIcon: {
    fontSize: 16,
    color: "#9A9A9A",
  },
  productDescription: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.muted,
  },
  tagObs: {
    alignSelf: "flex-start",
    backgroundColor: "#FFF0E6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 2,
  },
  tagObsText: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.primary,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },
  productPrice: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.text,
  },

  // Stepper (- 1 +)
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F5F3",
    borderRadius: 16,
    paddingHorizontal: 4,
    paddingVertical: 3,
    gap: 8,
  },
  stepperButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  stepperActionText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.muted,
  },
  stepperValue: {
    fontFamily: fonts.heading,
    fontSize: 13,
    color: colors.text,
  },
  stepperAddButton: {
    backgroundColor: colors.primary,
  },
  stepperAddText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  // Seção de bebidas
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 2,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.text,
  },
  sectionSubtitle: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.primary,
  },
  drinksContainer: {
    gap: 10,
    paddingVertical: 2,
  },
  drinkCard: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 10,
    gap: 10,
    width: 190,
    alignItems: "center",
  },
  drinkCan: {
    width: 44,
    height: 52,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cocaCan: {
    backgroundColor: "#E51A24",
  },
  guaranaCan: {
    backgroundColor: "#007A33",
  },
  canText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
  },
  drinkInfo: {
    flex: 1,
    gap: 2,
  },
  drinkName: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.text,
  },
  drinkDetail: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.muted,
  },
  drinkBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 2,
  },
  drinkPrice: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.text,
  },
  drinkPlusBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#FFF0E6",
    alignItems: "center",
    justifyContent: "center",
  },
  drinkPlusText: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.primary,
  },

  // Endereço de entrega
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  titleIcon: {
    fontSize: 14,
  },
  cardTitle: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.text,
  },
  orangeLink: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.primary,
  },
  addressBody: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 2,
  },
  homeIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFF3EB",
    alignItems: "center",
    justifyContent: "center",
  },
  homeEmoji: {
    fontSize: 18,
  },
  addressInfo: {
    flex: 1,
    gap: 2,
  },
  addressBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  addressName: {
    fontFamily: fonts.heading,
    fontSize: 13,
    color: colors.text,
  },
  defaultBadge: {
    backgroundColor: "#F2EBE5",
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  defaultBadgeText: {
    fontFamily: fonts.body,
    fontSize: 9,
    color: colors.muted,
  },
  addressText: {
    fontFamily: fonts.body,
    fontSize: 11,
    lineHeight: 16,
    color: colors.muted,
  },

  // Opções de Pagamento
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#F4ECE5",
  },
  paymentOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: "#FFFDFB",
  },
  paymentIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  pixBadge: {
    backgroundColor: "#E8F8F0",
  },
  cardBadge: {
    backgroundColor: "#FFF3E6",
  },
  cashBadge: {
    backgroundColor: "#F0EFEF",
  },
  pixIconText: {
    fontSize: 15,
  },
  cardIconText: {
    fontSize: 15,
  },
  cashIconText: {
    fontSize: 15,
  },
  paymentInfo: {
    flex: 1,
    gap: 2,
  },
  paymentTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  paymentName: {
    fontFamily: fonts.heading,
    fontSize: 13,
    color: colors.text,
  },
  paymentMuted: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.muted,
  },
  fastBadge: {
    backgroundColor: "#E2F7EB",
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  fastBadgeText: {
    fontFamily: fonts.heading,
    fontSize: 9,
    color: "#00884D",
  },
  paymentDesc: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.muted,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },

  // Cupom de Desconto
  couponCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8F2",
    borderRadius: 14,
    padding: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: "#FFE6D6",
  },
  couponIcon: {
    fontSize: 18,
  },
  couponInfo: {
    flex: 1,
    gap: 2,
  },
  couponTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  couponCode: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.text,
  },
  appliedBadge: {
    backgroundColor: "#E2F7EB",
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  appliedBadgeText: {
    fontFamily: fonts.heading,
    fontSize: 9,
    color: "#00884D",
  },
  couponSavings: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: "#00884D",
  },
  removeCouponText: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.muted,
  },

  // Resumo de valores
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.muted,
  },
  summaryValue: {
    fontFamily: fonts.heading,
    fontSize: 13,
    color: colors.text,
  },
  greenText: {
    color: "#00884D",
  },
  divider: {
    height: 1,
    backgroundColor: "#F4EDE6",
    marginVertical: 4,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 2,
  },
  totalLabel: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.text,
  },
  totalSub: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.muted,
  },
  totalValue: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.primary,
  },

  // Botão inferior de confirmação
  confirmButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 15,
    marginTop: 6,
    marginBottom: 10,
  },
  confirmButtonLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  confirmButtonBag: {
    fontSize: 16,
  },
  confirmButtonText: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: "#FFFFFF",
  },
  confirmButtonPrice: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: "#FFFFFF",
  },
});
