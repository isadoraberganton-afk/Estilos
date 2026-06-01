import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function Pagina22() {
  return (
    <ImageBackground 
      source={{ uri: "https://img.magnific.com/free-vector/black-golden-marble-background_52683-64370.jpg?semt=ais_hybrid&w=740&q=80" }}
      style={styles.fundo}
      imageStyle={styles.img}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.div1}>
          <Text style={styles.titulo}>GOLDEN NEBULA</Text>
          <Text style={styles.subtitulo}>PREMIUM COLLECTION</Text>
        </View>

        <View style={styles.div2}>
          <Text style={styles.emoji}>✨</Text>
          <Text style={styles.txtDourado}>Estelar</Text>
          <Text style={styles.txtBranco}>Brilho profundo capturado em poeira cósmica.</Text>
        </View>

        <View style={styles.div3}>
          <Text style={styles.txtBranco}>STATUS</Text>
          <Text style={styles.txtDourado}>99.4% PURE</Text>
        </View>

        <View style={styles.div4}>
          <Text style={styles.txtBranco}>
            A fusão perfeita entre a escuridão do espaço profundo e o reflexo metálico do ouro refinado.
          </Text>
        </View>

        <View style={styles.div5}>
          <TouchableOpacity style={styles.botao} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>Voltar para Home</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "#0A0806",
  },
  img: {
    resizeMode: "cover",
    opacity: 0.9,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 65,
    gap: 16,
  },
  div1: {
    alignItems: "center",
    marginBottom: 10,
  },
  div2: {
    backgroundColor: "rgba(15, 12, 10, 0.85)", 
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.3)", 
  },
  div3: {
    backgroundColor: "rgba(15, 12, 10, 0.85)",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.3)",
  },
  div4: {
    backgroundColor: "rgba(15, 12, 10, 0.85)",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.3)",
  },
  div5: {
    marginTop: 10,
    marginBottom: 20,
  },
  titulo: {
    color: "#FFD700", 
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 2,
    textAlign: "center",
  },
  subtitulo: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 3,
    marginTop: 4,
  },
  emoji: {
    fontSize: 24,
    marginBottom: 6,
  },
  txtDourado: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  txtBranco: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 20,
  },
  botao: {
    backgroundColor: "#D4AF37", 
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: "center",
  },
  txtBotao: {
    color: "#050505",
    fontWeight: "900",
    fontSize: 16,
  },
});
