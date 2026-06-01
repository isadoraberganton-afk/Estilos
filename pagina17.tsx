import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function Pagina17() {
  return (
    <ImageBackground 
      source={{ uri: "https://i.pinimg.com/736x/b5/90/84/b59084c1ed949c0e27087e0c60cf2242.jpg" }}
      style={styles.fundoCyber}
      imageStyle={styles.imgFundo}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.tituloEstilo}>▲ CYBER_SYSTEM_v4.2 ▲</Text>

        <View style={styles.div1}>
          <View style={styles.blocoStatus}>
            <Text style={styles.txtCyberP}>CORE STATUS: ONLINE</Text>
            <Text style={styles.txtCyberG}>43149S // 4.241S</Text>
          </View>
          <View style={styles.blocoMini} />
        </View>

        <View style={styles.div2}>
          <View style={styles.linhaAlerta}>
            <Text style={styles.txtAlerta}>[ SECURITY OVERRIDE ]</Text>
            <Text style={styles.txtAlerta}>3.14</Text>
          </View>
          <Text style={styles.txtCyberP}>Lsmsony N03789 // Current Syncing</Text>
          <View style={styles.barraProgresso}>
            <View style={styles.barraPreenchida} />
          </View>
        </View>

        <View style={styles.div3}>
          <View style={styles.caixaGrafico}>
            <View style={styles.circuloHUD} />
            <Text style={styles.txtCyberM}>RADAR_SCAN</Text>
          </View>
          
          <View style={styles.caixaGrade}>
            <Text style={styles.txtCyberP}>INVENTORY</Text>
            <View style={styles.gradeItens}>
              <View style={styles.itemSlot}><Text style={styles.txtItem}>✖</Text></View>
              <View style={styles.itemSlot}><Text style={styles.txtItem}>▲</Text></View>
              <View style={styles.itemSlot}><Text style={styles.txtItem}>◆</Text></View>
            </View>
          </View>
        </View>

        <View style={styles.div4}>
          <Text style={styles.txtCyberM}>THE_FLATIONS_DATA</Text>
          <Text style={styles.txtCyberP}>Over fast flow on system networks. Process terminated beyond error logging map.</Text>
        </View>

        <View style={styles.div5}>
          <TouchableOpacity style={styles.botaoCyber} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>▶ TERMINAL_EXIT</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundoCyber: {
    flex: 1,
    backgroundColor: "#030207",
  },
  imgFundo: {
    resizeMode: "cover",
    opacity: 0., 
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
    gap: 16,
  },
  tituloEstilo: {
    color: "#00F0FF",
    fontSize: 18,
    fontWeight: "900",
    fontFamily: "monospace",
    textAlign: "center",
    letterSpacing: 2,
    marginBottom: 10,
    textShadowColor: "rgba(0, 240, 255, 0.8)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  div1: {
    flexDirection: "row",
    gap: 12,
  },
  blocoStatus: {
    flex: 1,
    backgroundColor: "rgba(10, 8, 20, 0.85)",
    borderWidth: 2,
    borderColor: "#FF007F",
    padding: 12,
  },
  blocoMini: {
    width: 60,
    backgroundColor: "rgba(10, 8, 20, 0.85)",
    borderWidth: 2,
    borderColor: "#00F0FF",
  },
  div2: {
    backgroundColor: "rgba(10, 8, 20, 0.85)",
    borderWidth: 2,
    borderColor: "#FF007F",
    padding: 14,
  },
  linhaAlerta: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FF007F",
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 10,
  },
  txtAlerta: {
    color: "#000000",
    fontFamily: "monospace",
    fontWeight: "900",
    fontSize: 12,
  },
  barraProgresso: {
    height: 8,
    backgroundColor: "#201025",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#FF007F",
  },
  barraPreenchida: {
    width: "75%",
    height: "100%",
    backgroundColor: "#00F0FF",
  },
  div3: {
    flexDirection: "row",
    gap: 12,
  },
  caixaGrafico: {
    flex: 1,
    backgroundColor: "rgba(10, 8, 20, 0.85)",
    borderWidth: 2,
    borderColor: "#00F0FF",
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    height: 140,
  },
  circuloHUD: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: "#00F0FF",
    borderStyle: "dashed",
    marginBottom: 10,
  },
  caixaGrade: {
    flex: 1,
    backgroundColor: "rgba(10, 8, 20, 0.85)",
    borderWidth: 2,
    borderColor: "#FF007F",
    padding: 12,
    height: 140,
  },
  gradeItens: {
    flexDirection: "row",
    gap: 6,
    marginTop: 15,
  },
  itemSlot: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#FF007F",
    backgroundColor: "rgba(255, 0, 127, 0.05)",
    justifyContent: "center",
    alignItems: "center",
  },
  div4: {
    backgroundColor: "rgba(10, 8, 20, 0.85)",
    borderWidth: 2,
    borderColor: "#FF007F",
    padding: 16,
  },
  div5: {
    marginTop: 10,
    marginBottom: 20,
  },
  botaoCyber: {
    backgroundColor: "rgba(0, 240, 255, 0.1)",
    borderWidth: 2,
    borderColor: "#00F0FF",
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#00F0FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },
  txtBotao: {
    color: "#00F0FF",
    fontFamily: "monospace",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 2,
    textShadowColor: "rgba(0, 240, 255, 0.5)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
  txtCyberG: {
    color: "#00F0FF",
    fontFamily: "monospace",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 4,
  },
  txtCyberM: {
    color: "#FF007F",
    fontFamily: "monospace",
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 4,
  },
  txtCyberP: {
    color: "#A095B5",
    fontFamily: "monospace",
    fontSize: 11,
    lineHeight: 16,
  },
  txtItem: {
    color: "#FF007F",
    fontFamily: "monospace",
    fontSize: 12,
    fontWeight: "bold",
  },
});
