import { router } from "expo-router";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";

export default function Pagina10() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      <Text style={styles.logo}>JAPANDI</Text>

      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f", // Imagem de interior zen/botânico
        }}
        style={styles.imagem}
      />

      <View style={styles.div1}>
        <Text style={styles.titulo}>WABI-SABI</Text>
        <Text style={styles.texto}>
          A essência do Japandi abraça a filosofia wabi-sabi: encontrar beleza na
          imperfeição, na simplicidade e na passagem do tempo. Materiais naturais
          como madeira rústica, pedra e cerâmica moldam o espaço.
        </Text>
      </View>

      <View style={styles.div2}>
        <Text style={styles.titulo}>CONEXÃO ORGÂNICA</Text>
        <Text style={styles.texto}>
          Uma fusão harmoniosa entre o aconchego funcional do minimalismo escandinavo
          e a serenidade da estética tradicional japonesa. O design respira através
          de linhas limpas e tons terrosos suaves.
        </Text>
      </View>

      <View style={styles.div3}>
        <Text style={styles.titulo}>TONS DA TERRA</Text>
        <Text style={styles.texto}>
          A paleta acalma os sentidos. Elementos em verde botânico opaco, bege areia e
          cinza carvão criam um santuário visual longe do caos urbano, trazendo a
          natureza diretamente para a interface.
        </Text>
      </View>

      {/* Botão customizado e minimalista integrado ao estilo */}
      <TouchableOpacity 
        style={styles.botaoCustomizado} 
        onPress={() => router.push("/")}
      >
        <Text style={styles.textoBotao}>Retornar ao Início</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F0E8", // Base Off-White Japandi da imagem
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  logo: {
    fontSize: 28,
    textAlign: "center",
    letterSpacing: 10,
    color: "#5E5E5E", // Cinza carvão suave da imagem
    marginBottom: 28,
    fontWeight: "300",
  },

  imagem: {
    width: "100%",
    height: 250,
    borderRadius: 24, // Bordas bem arredondadas e orgânicas
    marginBottom: 28,
  },

  div1: {
    marginBottom: 24,
    backgroundColor: "#E6E4E0", // Tom sutil de contraste para o card
    padding: 20,
    borderRadius: 20,
  },

  div2: {
    marginBottom: 24,
    backgroundColor: "#E0CFC3", // Bege rosado/areia da imagem
    padding: 20,
    borderRadius: 20,
  },

  div3: {
    marginBottom: 32,
    backgroundColor: "#B9B99D", // Verde oliva/musgo lavado da imagem
    padding: 20,
    borderRadius: 20,
  },

  titulo: {
    fontSize: 16,
    letterSpacing: 3,
    color: "#5E5E5E", 
    marginBottom: 10,
    fontWeight: "600",
  },

  texto: {
    fontSize: 14,
    color: "#5E5E5E",
    lineHeight: 22,
    textAlign: "justify",
    opacity: 0.9,
  },

  botaoCustomizado: {
    backgroundColor: "#606C5A", // Verde botânico escuro da imagem
    paddingVertical: 16,
    borderRadius: 30, // Botão em formato de pílula orgânica
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 60, // Espaço extra no final do scroll
  },

  textoBotao: {
    color: "#F3F0E8", // Texto claro contrastante
    fontSize: 15,
    letterSpacing: 2,
    fontWeight: "500",
  },
});