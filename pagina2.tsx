import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function PaginaSpace() {
  return (
    <ImageBackground 
      source={{ uri: "https://i.pinimg.com/1200x/17/e4/b8/17e4b8f0969b3b5e4898223e81dff5d6.jpg" }}
      style={styles.fundo}
      imageStyle={styles.img}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.div1}>
          <Text style={styles.titulo}>ORBITAL MISSION</Text>
          <Text style={styles.subtitulo}>SYSTEM STATUS: NOMINAL</Text>
        </View>

        <View style={styles.div2}>
          <Text style={styles.txtDestaque}>🛰️ TELEMETRIA</Text>
          <Text style={styles.txtCorpo}>Conexão estável com o satélite de mapeamento quântico na órbita baixa.</Text>
        </View>

        <View style={styles.linhaModulos}>
          
          <View style={styles.div3}>
            <Text style={styles.txtMini}>OXIGÊNIO</Text>
            <Text style={styles.txtValor}>98%</Text>
          </View>

          <View style={styles.div4}>
            <Text style={styles.txtMini}>PROPULSÃO</Text>
            <Text style={styles.txtValor}>READY</Text>
          </View>

        </View>

        <View style={styles.div5}>
          <TouchableOpacity style={styles.botao} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>DESCONECTAR ➔</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "#030712", // O tom escuro que vai preencher o fundo por trás da imagem
  },
  img: {
    resizeMode: "cover",
    opacity: 0.35, // ADICIONADO: Controla a transparência da imagem (quanto menor, mais escuro fica o fundo)
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 170,
    gap: 20,
  },
  div1: {
    alignItems: "center",
    marginBottom: 10,
  },
  titulo: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 3,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  subtitulo: {
    color: "#E5E7EB",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 6,
  },
  div2: {
    backgroundColor: "rgba(17, 24, 39, 0.85)",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  txtDestaque: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  txtCorpo: {
    color: "#D1D5DB",
    fontSize: 14,
    lineHeight: 20,
  },
  linhaModulos: {
    flexDirection: "row",
    gap: 16,
  },
  div3: {
    flex: 1,
    backgroundColor: "rgba(17, 24, 39, 0.85)",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  div4: {
    flex: 1,
    backgroundColor: "rgba(17, 24, 39, 0.85)",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.15)",
  },
  txtMini: {
    color: "#9CA3AF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 4,
  },
  txtValor: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
  },
  div5: {
    marginTop: 20,
  },
  botao: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  txtBotao: {
    color: "#030712",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 1,
  },
});

