import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function Pagina20() {
  return (
    <ImageBackground 
      source={{ uri: "https://unsplash.com" }}
      style={styles.fundoCottage}
      imageStyle={styles.imgFundo}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.div1}>
          <Text style={styles.tituloGrande}>Cottagecore</Text>
          <Text style={styles.tagline}>INTERIOR DESIGN</Text>
          <View style={styles.linhaRústica} />
        </View>

        <View style={styles.div2}>
          <Text style={styles.txtDescricao}>
            A estética que celebra o retorno à vida simples, misturando texturas de madeira natural, plantas internas e a luz acolhedora do campo.
          </Text>
        </View>

        <View style={styles.div3}>
          <View style={styles.blocoAtributo}>
            <Text style={styles.emojiEspaço}>🪴</Text>
            <Text style={styles.txtAtributo}>Botânica</Text>
          </View>
          
          <View style={styles.blocoAtributo}>
            <Text style={styles.emojiEspaço}>🪑</Text>
            <Text style={styles.txtAtributo}>Artesanal</Text>
          </View>
        </View>

        <View style={styles.div4}>
          <Text style={styles.txtSubtitulo}>Espaços Inspiradores</Text>
          <Text style={styles.txtItem}>• Cozinhas de Fazenda</Text>
          <Text style={styles.txtItem}>• Iluminação Quente e Velas</Text>
          <Text style={styles.txtItem}>• Móveis de Madeira Maciça</Text>
        </View>

        <View style={styles.div5}>
          <TouchableOpacity style={styles.botaoCottage} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>Voltar para Home</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundoCottage: {
    flex: 1,
    backgroundColor: "#FFFDF9", 
  },
  imgFundo: {
    resizeMode: "cover",
    opacity: 0.6, 
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 80,
    gap: 24,
  },
  div1: {
    alignItems: "center",
    marginBottom: 10,
  },
  tituloGrande: {
    fontSize: 44,
    fontFamily: "serif",
    fontWeight: "400",
    color: "#4E3629", 
    textAlign: "center",
  },
  tagline: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8C6A4B", 
    letterSpacing: 4,
    marginTop: 6,
  },
  linhaRústica: {
    height: 1,
    backgroundColor: "rgba(140, 106, 75, 0.3)",
    width: "50%",
    marginTop: 15,
  },
  div2: {
    backgroundColor: "rgba(238, 223, 200, 0.93)", 
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(140, 106, 75, 0.15)",
  },
  txtDescricao: {
    color: "#5C4638",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "500",
  },
  div3: {
    flexDirection: "row",
    gap: 16,
  },
  blocoAtributo: {
    flex: 1,
    backgroundColor: "rgba(239, 228, 210, 0.93)",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(140, 106, 75, 0.15)",
  },
  emojiEspaço: {
    fontSize: 24,
    marginBottom: 6,
  },
  txtAtributo: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E3629",
    letterSpacing: 0.5,
  },
  div4: {
    backgroundColor: "rgba(176, 209, 181, 0.93)", 
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(140, 166, 143, 0.3)",
  },
  txtSubtitulo: {
    fontSize: 16,
    fontFamily: "serif",
    fontWeight: "bold",
    color: "#2E4A34", 
    marginBottom: 12,
  },
  txtItem: {
    color: "#3D5A43", 
    fontSize: 14,
    marginBottom: 6,
    fontWeight: "500",
  },
  div5: {
    marginTop: 10,
    marginBottom: 30,
  },
  botaoCottage: {
    backgroundColor: "#5f402f", 
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },
  txtBotao: {
    color: "#FFFDF9", 
    fontWeight: "bold",
    fontSize: 16,
  },
});
