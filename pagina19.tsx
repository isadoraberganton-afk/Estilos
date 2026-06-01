import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function Pagina19() {
  return (
    <ImageBackground 
      source={{ uri: "https://i.pinimg.com/1200x/75/42/a3/7542a39cb93e68aee1e421a241e6b6bf.jpg" }}
      style={styles.fundoAquarela}
      imageStyle={styles.imgFundo}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.div1}>
          <Text style={styles.tagline}>COLEÇÃO PRIMAVERA // 2026</Text>
          <Text style={styles.tituloGrande}>Watercolor</Text>
          <View style={styles.linhaFina} />
        </View>

        <View style={styles.div2}>
          <Text style={styles.txtPoetico}>
            "A arte flui onde as palavras falham. Traços suaves de tinta diluída criam texturas orgânicas e formas abstratas na superfície do papel."
          </Text>
        </View>

        <View style={styles.div3}>
          <View style={styles.caixaSimetrica}>
            <Text style={styles.txtNumero}>01</Text>
            <Text style={styles.txtRotulo}>Fluidez</Text>
          </View>
          
          <View style={styles.caixaSimetrica}>
            <Text style={styles.txtNumero}>02</Text>
            <Text style={styles.txtRotulo}>Transparência</Text>
          </View>
        </View>

        <View style={styles.div4}>
          <Text style={styles.txtDetalhe}>Explore o portfólio completo de artes fluidas e texturas minerais.</Text>
          <TouchableOpacity style={styles.btnLink}>
            <Text style={styles.txtBtnLink}>Ver Galeria ➔</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.div5}>
          <TouchableOpacity style={styles.botaoHome} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>Voltar para Home</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundoAquarela: {
    flex: 1,
    backgroundColor: "#FFF5F5",
  },
  imgFundo: {
    resizeMode: "cover",
    opacity: 0.9,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 70,
    gap: 24,
  },
  div1: {
    alignItems: "center",
    marginBottom: 10,
  },
  tagline: {
    fontSize: 11,
    fontWeight: "700",
    color: "#C2185B",
    letterSpacing: 3,
    marginBottom: 6,
  },
  tituloGrande: {
    fontSize: 48,
    fontFamily: "serif",
    fontWeight: "300",
    color: "#2C3E50",
    textAlign: "center",
  },
  linhaFina: {
    height: 1,
    backgroundColor: "rgba(194, 24, 91, 0.3)",
    width: "40%",
    marginTop: 15,
  },
  div2: {
    backgroundColor: "rgba(255, 255, 255, 0.75)",
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  txtPoetico: {
    color: "#4A4A4A",
    fontSize: 16,
    fontFamily: "serif",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 26,
  },
  div3: {
    flexDirection: "row",
    gap: 16,
  },
  caixaSimetrica: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.75)",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  txtNumero: {
    fontSize: 24,
    fontWeight: "300",
    fontFamily: "serif",
    color: "#C2185B",
    marginBottom: 4,
  },
  txtRotulo: {
    fontSize: 13,
    fontWeight: "600",
    color: "#5C6BC0",
    letterSpacing: 1,
  },
  div4: {
    backgroundColor: "rgba(255, 255, 255, 0.75)",
    padding: 20,
    borderRadius: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  txtDetalhe: {
    color: "#555555",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 16,
    fontWeight: "500",
  },
  btnLink: {
    borderBottomWidth: 1,
    borderBottomColor: "#C2185B",
    paddingBottom: 2,
  },
  txtBtnLink: {
    color: "#C2185B",
    fontWeight: "700",
    fontSize: 14,
  },
  div5: {
    marginTop: 15,
    marginBottom: 30,
  },
  botaoHome: {
    backgroundColor: "rgba(44, 62, 80, 0.9)",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  txtBotao: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
  },
});
