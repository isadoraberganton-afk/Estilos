import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Pagina13() {
  return (
    <View style={styles.container}>
      <Text style={styles.tituloEstilo}>PS1 RPG UI STYLE</Text>
      <View style={styles.div1}>
        <View style={styles.linhaMenu}>
          <Text style={[styles.txtMenu, { color: "#D188FF" }]}>MAGIC ▶</Text>
          <View style={[styles.esfera, { backgroundColor: "#8A2BE2" }]} />
        </View>

        <View style={styles.linhaMenu}>
          <Text style={[styles.txtMenu, { color: "#7FE2FF" }]}>SYSTEM ▶</Text>
          <View style={[styles.esfera, { backgroundColor: "#00CED1" }]} />
        </View>

        <View style={styles.linhaMenu}>
          <Text style={[styles.txtMenu, { color: "#8BFF9D" }]}>FORM ▶</Text>
          <View style={[styles.esfera, { backgroundColor: "#00AA22" }]} />
        </View>

        <View style={styles.linhaMenu}>
          <Text style={[styles.txtMenu, { color: "#FFF9A6" }]}>STATUS ▶</Text>
          <View style={[styles.esfera, { backgroundColor: "#A9A100" }]} />
        </View>
      </View>

      <View style={styles.div2}>
        <View style={styles.linhaStatus}>
          <View style={styles.caixaPersonagem}>
            <Text style={styles.nome}>PSXUI</Text>
            <Text style={styles.txt}>
              <Text style={styles.hp}>HP</Text> 70 / 70
            </Text>
            <Text style={styles.txt}>
              <Text style={styles.sp}>SP</Text> 62 / 62
            </Text>
          </View>

          <View style={styles.caixaPersonagem}>
            <Text style={styles.nome}>NATE</Text>
            <Text style={styles.txt}>
              <Text style={styles.hp}>HP</Text> 63 / 63
            </Text>
            <Text style={styles.txt}>
              <Text style={styles.sp}>SP</Text> 63 / 63
            </Text>
          </View>
        </View>

        <View style={styles.linhaStatus}>
          <View style={styles.caixaPersonagem}>
            <Text style={styles.nome}>MARK</Text>
            <Text style={styles.txt}>
              <Text style={styles.hp}>HP</Text> 78 / 78
            </Text>
            <Text style={styles.txt}>
              <Text style={styles.sp}>SP</Text> 58 / 58
            </Text>
          </View>

          <View style={styles.caixaPersonagem}>
            <Text style={styles.nome}>YUKI</Text>
            <Text style={styles.txt}>
              <Text style={styles.hp}>HP</Text> 67 / 67
            </Text>
            <Text style={styles.txt}>
              <Text style={styles.sp}>SP</Text> 64 / 64
            </Text>
          </View>
        </View>
      </View>

      {/* Div 3: Botão de Navegação */}
      <View style={styles.div3}>
        <TouchableOpacity style={styles.botao} onPress={() => router.push("/")}>
          <Text style={styles.txtBotao}>▶ RETURN TO HOME</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#001A4A",
    padding: 20,
    justifyContent: "space-between",
  },
   tituloEstilo: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
    fontFamily: "monospace",
    textAlign: "center",
    marginTop: 40,
    letterSpacing: 2,
  },

  // Divs principais de estrutura
  div1: {
    marginTop: 40,
    gap: 15,
  },
  div2: {
    backgroundColor: "#5A5D64",
    borderWidth: 3,
    borderColor: "#8A8E94",
    padding: 8,
    gap: 8,
  },
  div3: {
    marginBottom: 20,
  },

  // Alinhamentos internos do Menu
  linhaMenu: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 15,
  },
  txtMenu: {
    fontFamily: "monospace",
    fontSize: 16,
    fontWeight: "bold",
  },
  esfera: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  // Alinhamentos internos do Painel de Status
  linhaStatus: {
    flexDirection: "row",
    gap: 8,
  },
  caixaPersonagem: {
    flex: 1,
    backgroundColor: "#1A1C1E",
    borderWidth: 1,
    borderColor: "#3A3D42",
    padding: 10,
  },
  nome: {
    color: "#FFFFFF",
    fontFamily: "monospace",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 6,
  },
  txt: {
    color: "#FFFFFF",
    fontFamily: "monospace",
    fontSize: 12,
    marginBottom: 2,
  },
  hp: {
    color: "#FF9800",
    fontWeight: "bold",
  },
  sp: {
    color: "#FFD600",
    fontWeight: "bold",
  },

  // Estilização do Botão
  botao: {
    backgroundColor: "#1A1C1E",
    borderWidth: 2,
    borderColor: "#8A8E94",
    paddingVertical: 14,
    alignItems: "center",
  },
  txtBotao: {
    color: "#FFFFFF",
    fontFamily: "monospace",
    fontWeight: "bold",
    fontSize: 14,
  },
});
