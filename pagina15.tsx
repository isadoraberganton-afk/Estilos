import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function Pagina15() {
  return (
    <ImageBackground 
      source={{ uri: "https://i.pinimg.com/1200x/1b/47/56/1b4756854166eb5338b2bbc7445c9b46.jpg" }}
      style={styles.fundoY2K}
      imageStyle={styles.imgFundo}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.div1}>
          <Text style={styles.logo}>dstudio Y2K</Text>
          <Text style={styles.subLogo}>WEBSITE</Text>
        </View>

        <View style={styles.div2}>
          <View style={styles.barraJanela}>
            <Text style={styles.txtBarra}>Y2K_AESTHETIC.EXE</Text>
            <View style={styles.botoesJanelaTopo}>
              <View style={styles.miniQuadrado} />
              <View style={[styles.miniQuadrado, { backgroundColor: "#FF4081" }]} />
            </View>
          </View>

          <View style={styles.corpoJanela}>
            <Text style={styles.tituloPixel}>The A - Z Of Y2k Aesthetic In Web Design</Text>
            
            <View style={styles.botoesJanela}>
              <TouchableOpacity style={styles.btnAcao}>
                <Text style={styles.txtBtnAcao}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.btnAcao, styles.btnStart]}>
                <Text style={[styles.txtBtnAcao, styles.txtStart]}>Start</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.div3}>
          <View style={styles.caixaInfo}>
            <Text style={styles.txtInfo}>✦ Cyber-Pop Vibes ✦</Text>
            <Text style={styles.txtSubInfo}>
              Estética dos anos 2000 com tons rosa-chiclete, texturas iridescentes e padrões quadriculados.
            </Text>
          </View>
        </View>

        <View style={styles.div4}>
          <TouchableOpacity style={styles.botaoHome} onPress={() => router.push("/")}>
            <Text style={styles.txtBotaoHome}>[ RETORNAR ]</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundoY2K: {
    flex: 1,
    backgroundColor: "#FFC1CC",
  },
  imgFundo: {
    resizeMode: "cover",
    opacity: 0.9,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 65,
    gap: 30, 
  },
  div1: {
    alignItems: "center",
    marginBottom: 5,
  },
  logo: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FF1744", 
    letterSpacing: -1,
    fontStyle: "italic",
  },
  subLogo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 5,
    textShadowColor: "rgba(255, 23, 68, 0.8)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  div2: {
    backgroundColor: "#FFF0F5", 
    borderWidth: 4,
    borderColor: "#000000",
    shadowColor: "#000000",
    shadowOffset: { width: 6, height: 6 }, 
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },
  barraJanela: {
    backgroundColor: "#000000",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 8, 
  },
  txtBarra: {
    color: "#FFFFFF",
    fontSize: 12,
    fontFamily: "monospace",
    fontWeight: "bold",
  },
  botoesJanelaTopo: {
    flexDirection: "row",
    gap: 6,
  },
  miniQuadrado: {
    width: 12,
    height: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#000000",
  },
  corpoJanela: {
    paddingVertical: 45, 
    paddingHorizontal: 20,
    alignItems: "center",
  },
  tituloPixel: {
    fontSize: 24, 
    color: "#FF1744",
    fontWeight: "bold",
    fontFamily: "monospace",
    textAlign: "center",
    lineHeight: 32,
    marginBottom: 40, 
    textShadowColor: "rgba(0, 0, 0, 0.15)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
  botoesJanela: {
    flexDirection: "row",
    gap: 20,
    width: "100%",
    paddingHorizontal: 10,
  },
  btnAcao: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 3,
    borderColor: "#000000",
    paddingVertical: 14, 
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  btnStart: {
    backgroundColor: "#FF4081", 
  },
  txtBtnAcao: {
    fontFamily: "monospace",
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
  },
  txtStart: {
    color: "#FFFFFF",
  },
  div3: {
    backgroundColor: "rgba(255, 255, 255, 0.92)", 
    borderWidth: 3,
    borderColor: "#FF4081",
    paddingVertical: 30, 
    paddingHorizontal: 20,
    borderRadius: 0, 
    shadowColor: "#000000",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 0,
  },
  caixaInfo: {
    alignItems: "center",
  },
  txtInfo: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FF1744",
    marginBottom: 12,
  },
  txtSubInfo: {
    fontSize: 14,
    color: "#333333",
    textAlign: "center",
    lineHeight: 22,
    fontWeight: "600",
  },
  div4: {
    marginTop: 15,
    marginBottom: 20,
  },
  botaoHome: {
    backgroundColor: "#000000",
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  txtBotaoHome: {
    color: "#FFFFFF",
    fontFamily: "monospace",
    fontWeight: "bold",
    fontSize: 15,
    letterSpacing: 2,
  },
});
