import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { colors, fonts } from "../constants/theme";

/**
 * TELA 2: ACOMPANHAR PEDIDO (RASTREAMENTO)
 * Esta tela representa o rastreamento em tempo real de um pedido em andamento.
 * Contém o código de entrega, tempo estimado, linha do tempo dos status,
 * mapa visual estático simplificado, detalhes do restaurante e resumo do pedido.
 */
export default function RastreamentoScreen() {
  return (
    <Screen>
      {/* 1. CABEÇALHO */}
      <View style={styles.header}>
        {/* Botão de retorno (apenas visual, sem navegação) */}
        <Pressable style={styles.backButton} accessibilityLabel="Voltar">
          <Text style={styles.backArrow}>←</Text>
        </Pressable>

        {/* Título central */}
        <Text style={styles.headerTitle}>Rastreamento</Text>

        {/* Logo / Ícone da marca ComeAí */}
        <Image
          source={require("../assets/comeai-logo.png")}
          style={styles.brandIcon}
          resizeMode="contain"
          accessibilityLabel="Logo ComeAí"
        />
      </View>

      <View style={styles.container}>
        {/* 2. CARD DE PREVISÃO DE CHEGADA E CÓDIGO DO PEDIDO */}
        <View style={styles.card}>
          <View style={styles.topStatusRow}>
            {/* Tag de status ativo */}
            <View style={styles.statusActiveBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusActiveText}>Saiu para Entrega</Text>
            </View>

            {/* Número do pedido */}
            <Text style={styles.orderNumber}>#8492</Text>
          </View>

          <Text style={styles.estimatedLabel}>Chegada estimada</Text>

          {/* Horário estimado em destaque */}
          <View style={styles.timeRow}>
            <Text style={styles.estimatedTime}>20:45 - 21:00</Text>
            <Text style={styles.estimatedDiff}> (~25 min)</Text>
          </View>

          {/* Caixa destacada com o código de confirmação da entrega */}
          <View style={styles.deliveryCodeBox}>
            <View style={styles.deliveryCodeLeft}>
              <Text style={styles.codeIcon}>📋</Text>
              <Text style={styles.deliveryCodeLabel}>Código de entrega:</Text>
            </View>
            <Text style={styles.deliveryCodeValue}>5824</Text>
          </View>
        </View>

        {/* 3. SEÇÃO DE STATUS DA ENTREGA (LINHA DO TEMPO) */}
        <View style={styles.card}>
          <View style={styles.timelineHeader}>
            <Text style={styles.cardTitle}>Status da Entrega</Text>
            <View style={styles.onTimeBadge}>
              <Text style={styles.onTimeText}>No horário</Text>
            </View>
          </View>

          {/* Linha horizontal conectando as etapas */}
          <View style={styles.timelineProgressTrack}>
            <View style={styles.timelineProgressFill} />
          </View>

          {/* As 4 etapas visuais */}
          <View style={styles.timelineStepsRow}>
            {/* Etapa 1: Confirmado (Concluído) */}
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, styles.stepGreen]}>
                <Text style={styles.stepCheckIcon}>✓</Text>
              </View>
              <Text style={styles.stepTitle}>Confirmado</Text>
            </View>

            {/* Etapa 2: Preparando (Concluído) */}
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, styles.stepGreen]}>
                <Text style={styles.stepEmojiIcon}>🍳</Text>
              </View>
              <Text style={styles.stepTitle}>Preparando</Text>
            </View>

            {/* Etapa 3: Em rota (Ativo no momento) */}
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, styles.stepOrange]}>
                <Text style={styles.stepEmojiIcon}>🛵</Text>
              </View>
              <Text style={[styles.stepTitle, styles.stepTitleActive]}>Em rota</Text>
            </View>

            {/* Etapa 4: Entregue (Pendente) */}
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, styles.stepGray]}>
                <Text style={styles.stepEmojiMuted}>🏠</Text>
              </View>
              <Text style={[styles.stepTitle, styles.stepTitleMuted]}>Entregue</Text>
            </View>
          </View>
        </View>

        {/* 4. ÁREA VISUAL DO MAPA (ESTÁTICO SEM BIBLIOTECAS EXTERNAS) */}
        <View style={styles.card}>
          <View style={styles.mapCanvas}>
            {/* Ruas e quadras simuladas com Views */}
            <View style={styles.mapRoadHorizontal1} />
            <View style={styles.mapRoadHorizontal2} />
            <View style={styles.mapRoadVertical} />

            {/* Linha da rota percorrida */}
            <View style={styles.mapRoutePath} />

            {/* Ponto 1: Origem (Pizzaria do Zé) */}
            <View style={styles.mapPinOrigin}>
              <View style={styles.pinOriginBox}>
                <Text style={styles.pinStoreEmoji}>🏪</Text>
                <View>
                  <Text style={styles.pinStoreName}>Pizzaria do Zé</Text>
                  <Text style={styles.pinStoreRole}>Origem</Text>
                </View>
              </View>
            </View>

            {/* Entregador em trânsito pela rota */}
            <View style={styles.mapPinRider}>
              <View style={styles.riderCircle}>
                <Text style={styles.riderIcon}>🛵</Text>
              </View>
            </View>

            {/* Ponto 2: Destino (Endereço do Usuário) */}
            <View style={styles.mapPinDest}>
              <View style={styles.pinDestBox}>
                <Text style={styles.pinDestEmoji}>📍</Text>
                <View>
                  <Text style={styles.pinDestTitle}>Seu Endereço</Text>
                  <Text style={styles.pinDestSub}>Centro, Apto 102</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Rodapé informativo abaixo do mapa */}
          <View style={styles.transitFooter}>
            <View style={styles.transitLeft}>
              <View style={styles.transitIconCircle}>
                <Text style={styles.transitArrowEmoji}>↗</Text>
              </View>
              <View>
                <Text style={styles.transitTitle}>Em deslocamento no Centro</Text>
                <Text style={styles.transitSub}>Catolé do Rocha - PB</Text>
              </View>
            </View>
            <Text style={styles.transitEta}>5-8 min</Text>
          </View>
        </View>

        {/* 5. CARD COM DETALHES DA PIZZARIA E PRODUTOS COMPRADOS */}
        <View style={styles.card}>
          {/* Cabeçalho do restaurante */}
          <View style={styles.storeHeader}>
            <View style={styles.storeAvatar}>
              <Text style={styles.storeAvatarEmoji}>🍕</Text>
            </View>
            <View style={styles.storeInfo}>
              <View style={styles.storeNameRow}>
                <Text style={styles.storeName}>Pizzaria do Zé</Text>
                <Text style={styles.verifiedCheck}>✓</Text>
              </View>
              <Text style={styles.storeOrderId}>Pedido #8492</Text>
            </View>
          </View>

          {/* Item 1 do pedido */}
          <View style={styles.orderItemRow}>
            <View style={styles.itemQuantityBadge}>
              <Text style={styles.itemQuantityText}>1x</Text>
            </View>
            <View style={styles.itemDetailCol}>
              <Text style={styles.itemName}>Pizza Calabresa Artesanal (G)</Text>
              <Text style={styles.itemSub}>Borda recheada com Catupiry</Text>
            </View>
            <Text style={styles.itemPrice}>R$ 44,90</Text>
          </View>

          {/* Item 2 do pedido */}
          <View style={styles.orderItemRow}>
            <View style={styles.itemQuantityBadge}>
              <Text style={styles.itemQuantityText}>1x</Text>
            </View>
            <View style={styles.itemDetailCol}>
              <Text style={styles.itemName}>Coca-Cola Lata 350ml</Text>
              <Text style={styles.itemSub}>Gelada</Text>
            </View>
            <Text style={styles.itemPrice}>R$ 6,00</Text>
          </View>

          {/* Linha divisória */}
          <View style={styles.divider} />

          {/* Resumo do pagamento */}
          <View style={styles.paymentSummaryRow}>
            <Text style={styles.paymentSummaryLabel}>Subtotal</Text>
            <Text style={styles.paymentSummaryValue}>R$ 50,90</Text>
          </View>

          <View style={styles.paymentSummaryRow}>
            <Text style={[styles.paymentSummaryLabel, styles.greenText]}>
              Cupom de Desconto (PRIMEIRACOMPRA)
            </Text>
            <Text style={[styles.paymentSummaryValue, styles.greenText]}>- R$ 6,00</Text>
          </View>

          <View style={[styles.paymentSummaryRow, styles.paidRow]}>
            <View style={styles.paidMethod}>
              <Text style={styles.pixIconSmall}>🟩</Text>
              <Text style={styles.paidMethodText}>Pago via Pix</Text>
            </View>
            <Text style={styles.paidTotalText}>R$ 44,90</Text>
          </View>
        </View>

        {/* 6. BOTÃO VOLTAR PARA O INÍCIO (Apenas visual, sem navegação) */}
        <Pressable style={styles.homeButton}>
          <Text style={styles.homeButtonIcon}>🏠</Text>
          <Text style={styles.homeButtonText}>Voltar para o Início</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

/**
 * ESTILIZAÇÃO DA TELA DE RASTREAMENTO
 * Organizada para ter o visual limpo de cards claros e elementos arredondados
 */
const styles = StyleSheet.create({
  // Cabeçalho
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

  // Conteúdo principal
  container: {
    padding: 14,
    gap: 12,
  },

  // Padrão de Card
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 14,
    gap: 10,
  },
  cardTitle: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.text,
  },

  // Topo do status e previsão
  topStatusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusActiveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFF0E6",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  statusActiveText: {
    fontFamily: fonts.heading,
    fontSize: 10,
    color: colors.primary,
  },
  orderNumber: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.muted,
  },
  estimatedLabel: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.muted,
    marginTop: 2,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  estimatedTime: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
  },
  estimatedDiff: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.primary,
  },

  // Caixa de código de entrega
  deliveryCodeBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF5EE",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#FFE6D6",
  },
  deliveryCodeLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  codeIcon: {
    fontSize: 14,
  },
  deliveryCodeLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: "#80482B",
  },
  deliveryCodeValue: {
    fontFamily: fonts.heading,
    fontSize: 18,
    color: "#BD3E05",
    letterSpacing: 2,
  },

  // Linha do tempo (Status da Entrega)
  timelineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  onTimeBadge: {
    backgroundColor: "#E2F7EB",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  onTimeText: {
    fontFamily: fonts.heading,
    fontSize: 10,
    color: "#00884D",
  },
  timelineProgressTrack: {
    height: 3,
    backgroundColor: "#ECE5DF",
    borderRadius: 2,
    marginHorizontal: 22,
    marginTop: 10,
    position: "relative",
  },
  timelineProgressFill: {
    width: "70%",
    height: "100%",
    backgroundColor: "#00884D",
    borderRadius: 2,
  },
  timelineStepsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: -14,
  },
  stepItem: {
    alignItems: "center",
    width: 68,
    gap: 4,
  },
  stepCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.surface,
  },
  stepGreen: {
    backgroundColor: "#00884D",
  },
  stepOrange: {
    backgroundColor: colors.primary,
  },
  stepGray: {
    backgroundColor: "#EFECE8",
  },
  stepCheckIcon: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  stepEmojiIcon: {
    fontSize: 11,
  },
  stepEmojiMuted: {
    fontSize: 11,
    opacity: 0.4,
  },
  stepTitle: {
    fontFamily: fonts.heading,
    fontSize: 10,
    color: colors.text,
  },
  stepTitleActive: {
    color: colors.primary,
  },
  stepTitleMuted: {
    color: colors.muted,
  },

  // Mapa Visual Simulado
  mapCanvas: {
    height: 150,
    backgroundColor: "#DFECE3",
    borderRadius: 14,
    overflow: "hidden",
    position: "relative",
  },
  mapRoadHorizontal1: {
    position: "absolute",
    top: 36,
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: "#CEDECF",
  },
  mapRoadHorizontal2: {
    position: "absolute",
    bottom: 28,
    left: 0,
    right: 0,
    height: 10,
    backgroundColor: "#CEDECF",
  },
  mapRoadVertical: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: 14,
    backgroundColor: "#CEDECF",
  },
  mapRoutePath: {
    position: "absolute",
    top: 42,
    left: 70,
    width: 130,
    height: 48,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: colors.primary,
    borderBottomLeftRadius: 18,
  },
  mapPinOrigin: {
    position: "absolute",
    top: 14,
    left: 10,
  },
  pinOriginBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 4,
    borderWidth: 1,
    borderColor: "#E2DCD5",
  },
  pinStoreEmoji: {
    fontSize: 12,
  },
  pinStoreName: {
    fontFamily: fonts.heading,
    fontSize: 9,
    color: colors.text,
  },
  pinStoreRole: {
    fontFamily: fonts.body,
    fontSize: 8,
    color: colors.muted,
  },
  mapPinDest: {
    position: "absolute",
    bottom: 12,
    right: 12,
  },
  pinDestBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 4,
    borderWidth: 1,
    borderColor: "#E2DCD5",
  },
  pinDestEmoji: {
    fontSize: 12,
  },
  pinDestTitle: {
    fontFamily: fonts.heading,
    fontSize: 9,
    color: colors.text,
  },
  pinDestSub: {
    fontFamily: fonts.body,
    fontSize: 8,
    color: colors.muted,
  },
  mapPinRider: {
    position: "absolute",
    top: 76,
    left: "44%",
  },
  riderCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  riderIcon: {
    fontSize: 13,
  },

  // Rodapé do deslocamento
  transitFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 4,
  },
  transitLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  transitIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFF2E8",
    alignItems: "center",
    justifyContent: "center",
  },
  transitArrowEmoji: {
    fontSize: 13,
    color: colors.primary,
  },
  transitTitle: {
    fontFamily: fonts.heading,
    fontSize: 11,
    color: colors.text,
  },
  transitSub: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.muted,
  },
  transitEta: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.primary,
  },

  // Informações da Pizzaria e Itens
  storeHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingBottom: 4,
  },
  storeAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFF0E6",
    alignItems: "center",
    justifyContent: "center",
  },
  storeAvatarEmoji: {
    fontSize: 16,
  },
  storeInfo: {
    flex: 1,
    gap: 1,
  },
  storeNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  storeName: {
    fontFamily: fonts.heading,
    fontSize: 13,
    color: colors.text,
  },
  verifiedCheck: {
    fontSize: 10,
    color: "#FFFFFF",
    backgroundColor: "#B34A1B",
    width: 14,
    height: 14,
    borderRadius: 7,
    textAlign: "center",
    lineHeight: 14,
  },
  storeOrderId: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.muted,
  },

  // Itens do pedido
  orderItemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  itemQuantityBadge: {
    backgroundColor: "#F4ECE5",
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  itemQuantityText: {
    fontFamily: fonts.heading,
    fontSize: 10,
    color: colors.text,
  },
  itemDetailCol: {
    flex: 1,
    gap: 1,
  },
  itemName: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.text,
  },
  itemSub: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.muted,
  },
  itemPrice: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.text,
  },

  // Resumo de pagamento no pedido
  divider: {
    height: 1,
    backgroundColor: "#F4EDE6",
    marginVertical: 4,
  },
  paymentSummaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  paymentSummaryLabel: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.muted,
  },
  paymentSummaryValue: {
    fontFamily: fonts.heading,
    fontSize: 11,
    color: colors.text,
  },
  greenText: {
    color: "#00884D",
  },
  paidRow: {
    marginTop: 4,
    paddingTop: 4,
  },
  paidMethod: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  pixIconSmall: {
    fontSize: 10,
  },
  paidMethodText: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.text,
  },
  paidTotalText: {
    fontFamily: fonts.heading,
    fontSize: 15,
    color: colors.text,
  },

  // Botão Voltar para o Início
  homeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: "#E8DFD8",
    borderRadius: 16,
    paddingVertical: 14,
    marginTop: 4,
    marginBottom: 10,
  },
  homeButtonIcon: {
    fontSize: 15,
  },
  homeButtonText: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.text,
  },
});
