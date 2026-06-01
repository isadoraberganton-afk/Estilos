import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Pagina4() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.tituloGeral}>RETRO UI</Text>

      <View style={styles.window}>
        
        <View style={styles.titleBar}>
          <Text style={styles.title}>RetroUI.exe</Text>
          <View style={styles.windowButtons}>
            <View style={styles.miniSquare}><Text style={styles.txtBtn}>_</Text></View>
            <View style={styles.miniSquare}><Text style={styles.txtBtn}>X</Text></View>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.heading}>♡ Bem-vindo ♡</Text>

          <Text style={styles.text}>
            Esta página segue o estilo Retro Pixel UI inspirado nos anos 2000.
          </Text>

          <TouchableOpacity style={styles.pixelButton} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>Voltar para Home</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D3BBDD",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  tituloGeral: {
    fontSize: 28,
    fontWeight: "900",
    color: "#3D2B56",
    fontFamily: "monospace",
    letterSpacing: 4,
    marginBottom: 25,
  },
  window: {
    width: "95%",
    backgroundColor: "#F4E3D7",
    borderWidth: 3,
    borderTopColor: "#FFFFFF",
    borderLeftColor: "#FFFFFF",
    borderRightColor: "#7A6855",
    borderBottomColor: "#7A6855",
  },
  titleBar: {
    backgroundColor: "#F58AB4",
    padding: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#3D2B56",
  },
  title: {
    color: "#3D2B56",
    fontWeight: "bold",
    fontSize: 14,
    fontFamily: "monospace",
  },
  windowButtons: {
    flexDirection: "row",
    gap: 4,
  },
  miniSquare: {
    backgroundColor: "#F4E3D7",
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderTopColor: "#FFFFFF",
    borderLeftColor: "#FFFFFF",
    borderRightColor: "#7A6855",
    borderBottomColor: "#7A6855",
  },
  txtBtn: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#3D2B56",
    lineHeight: 10,
  },
  content: {
    padding: 24,
    alignItems: "center",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#9D16AF",
    marginBottom: 15,
    fontFamily: "serif",
  },
  text: {
    textAlign: "center",
    fontSize: 14,
    color: "#5F4B8B",
    marginBottom: 25,
    lineHeight: 20,
    fontWeight: "600",
  },
  pixelButton: {
    backgroundColor: "#F58AB4",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderWidth: 3,
    borderTopColor: "#FFFFFF",
    borderLeftColor: "#FFFFFF",
    borderRightColor: "#3D2B56",
    borderBottomColor: "#3D2B56",
  },
  txtBotao: {
    color: "#3D2B56",
    fontWeight: "bold",
    fontSize: 14,
    fontFamily: "monospace",
  },
});
