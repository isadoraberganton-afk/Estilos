import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";

export default function Pagina12() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      <View style={styles.div1}>
        <View style={styles.barraTitulo}>
          <Text style={styles.txtTitulo}>★ ANOS_90_DESENHOS.EXE ★</Text>
          <View style={styles.botoesJanela}>
            <View style={styles.quadradinho}><Text style={styles.txtX}>_</Text></View>
            <View style={styles.quadradinho}><Text style={styles.txtX}>X</Text></View>
          </View>
        </View>
        
        <View style={styles.corpoJanela}>
          <Text style={styles.marquee}>!!! GALERIA DE CLÁSSICOS !!! NOSTALGIA 90S !!!</Text>
          <View style={styles.linhaNeon} />
          
          <View style={styles.gradeDesenhos}>
            
            <View style={styles.cardDesenho}>
              <Image 
                source={{ uri: "https://i.pinimg.com/1200x/ad/d4/ec/add4ec7eb63491893d70129822a4bd95.jpg" }} 
                style={styles.imgVertical}
              />
              <View style={styles.caixaAlerta}>
                <Text style={styles.txtAlerta}>Dragon Ball Z</Text>
              </View>
            </View>

            <View style={styles.cardDesenho}>
              <Image 
                source={{ uri: "https://i.pinimg.com/736x/a9/c2/83/a9c28326da6488b5ae32cd27464f6ef5.jpg" }} 
                style={styles.imgVertical}
              />
              <View style={styles.caixaAlerta}>
                <Text style={styles.txtAlerta}>Pokémon</Text>
              </View>
            </View>

            <View style={styles.cardDesenho}>
              <Image 
                source={{ uri: "https://i.pinimg.com/736x/a0/69/a0/a069a01745ec9eb7cb1bf17a5995bd88.jpg" }} 
                style={styles.imgVertical}
              />
              <View style={styles.caixaAlerta}>
                <Text style={styles.txtAlerta}>Dexter</Text>
              </View>
            </View>

            <View style={styles.cardDesenho}>
              <Image 
                source={{ uri: "https://i.pinimg.com/736x/4b/b0/eb/4bb0ebf208629fe2df1aadea86d6c83c.jpg" }} 
                style={styles.imgVertical}
              />
              <View style={styles.caixaAlerta}>
                <Text style={styles.txtAlerta}>Coragem</Text>
              </View>
            </View>

          </View>
        </View>
      </View>

      <View style={styles.div3}>
        <TouchableOpacity style={styles.botao95} onPress={() => router.push("/")}>
          <Text style={styles.txtBotao95}>[ INICIAR ] Voltar para Home</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F0FE", 
  },
  content: {
    padding: 15,
    paddingTop: 50,
    gap: 20,
  },
  div1: {
    backgroundColor: "#F5F5F5", 
    borderWidth: 3,
    borderTopColor: "#FFF",
    borderLeftColor: "#FFF",
    borderRightColor: "#A0A0A0",
    borderBottomColor: "#A0A0A0",
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 0,
    elevation: 4,
  },
  div3: {
    alignItems: "center",
    marginTop: 10,
  },
  barraTitulo: {
    backgroundColor: "#B39DDB", 
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 6,
  },
  txtTitulo: {
    color: "#000000", 
    fontWeight: "bold",
    fontSize: 12,
    fontFamily: "monospace",
  },
  botoesJanela: {
    flexDirection: "row",
    gap: 4,
  },
  quadradinho: {
    backgroundColor: "#E0E0E0",
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderTopColor: "#FFF",
    borderLeftColor: "#FFF",
    borderRightColor: "#777",
    borderBottomColor: "#777",
  },
  txtX: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#000",
    lineHeight: 10,
  },
  corpoJanela: {
    padding: 8,
    backgroundColor: "#FAFAFA", 
  },
  marquee: {
    color: "#D32F2F", 
    fontFamily: "monospace",
    fontWeight: "bold",
    fontSize: 13,
    textAlign: "center",
    marginBottom: 8,
  },
  linhaNeon: {
    height: 4,
    backgroundColor: "#4DD0E1", 
    marginBottom: 12,
  },
  gradeDesenhos: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  cardDesenho: {
    width: "48%",
    marginBottom: 10,
  },
  imgVertical: {
    width: "100%",
    height: 240,
    borderWidth: 2,
    borderColor: "#B39DDB",
    backgroundColor: "#FFF",
    resizeMode: "cover",
  },
  caixaAlerta: {
    backgroundColor: "#E1BEE7", 
    padding: 6,
    marginTop: 6,
    borderWidth: 2,
    borderColor: "#000",
  },
  txtAlerta: {
    color: "#000000",
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "monospace",
    fontSize: 11,
  },
  botao95: {
    backgroundColor: "#E0E0E0",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderWidth: 3,
    borderTopColor: "#FFF",
    borderLeftColor: "#FFF",
    borderRightColor: "#777",
    borderBottomColor: "#777",
  },
  txtBotao95: {
    color: "#000000",
    fontWeight: "bold",
    fontFamily: "monospace",
    fontSize: 14,
  },
});
