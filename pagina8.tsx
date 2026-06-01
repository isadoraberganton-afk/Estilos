import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";

export default function Pagina8() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>BIEBER BENTO GRID</Text>

      <View style={styles.bentoBox}>
        
        {/* Bloco Superior */}
        <View style={styles.linhaCima}>
          
          <ImageBackground 
            source={{ uri: "https://media1.popsugar-assets.com/files/thumbor/U5OO6OCdPVwQAvGBvq2kP7Vf5I8=/550x309/top/filters:format_auto():quality(85):extract_cover()/2014/02/19/821/n/1922398/c49da262ad6f1790_Bieber.gif" }}
            style={styles.div1}
            imageStyle={styles.img}
          >
            <View style={styles.overlay}>
              <Text style={styles.textoG}>Baby</Text>
            </View>
          </ImageBackground>
          
          <View style={styles.coluna}>
            
            <ImageBackground 
              source={{ uri: "https://s2.glbimg.com/XYylQeSUBA9ALxRhjnLOFizTKSg=/1200x630/s.glbimg.com/jo/g1/f/original/2015/10/22/bieber.jpg" }}
              style={styles.divGeral}
              imageStyle={styles.img}
            >
              <View style={styles.overlay}>
                <Text style={styles.textoP}>Sorry</Text>
              </View>
            </ImageBackground>

            <ImageBackground 
              source={{ uri: "https://i.ytimg.com/vi/zrzSHLmChfg/maxresdefault.jpg" }}
              style={styles.divGeral}
              imageStyle={styles.img}
            >
              <View style={styles.overlay}>
                <Text style={styles.textoP}>All that matters</Text>
              </View>
            </ImageBackground>

          </View>
        </View>

        {/* Bloco Inferior (Aumentado) */}
        <View style={styles.linhaBaixo}>
          
          <ImageBackground 
            source={{ uri: "https://pbs.twimg.com/media/FUtsXhpXsAIJOdC.jpg" }}
            style={styles.divGeral}
            imageStyle={styles.img}
          >
            <View style={styles.overlay}>
              <Text style={styles.textoP}>Never say never</Text>
            </View>
          </ImageBackground>

          <ImageBackground 
            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2n2Jp1yWZwHkt3E05ccSInv_mSxjtMjaF1g&s" }}
            style={styles.divGeral}
            imageStyle={styles.img}
          >
            <View style={styles.overlay}>
              <Text style={styles.textoP}>Monster</Text>
            </View>
          </ImageBackground>

        </View>

      </View>

      <TouchableOpacity style={styles.botao} onPress={() => router.push("/")}>
        <Text style={styles.textoBotao}>Voltar para Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0D0D0D",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 20,
    letterSpacing: 3,
  },
  bentoBox: {
    backgroundColor: "#1A1A1A",
    padding: 10,
    borderRadius: 24,
    height: 500,
    gap: 10,
  },
  linhaCima: {
    flex: 2,
    flexDirection: "row",
    gap: 10,
  },
  coluna: {
    flex: 1,
    gap: 10,
  },
  linhaBaixo: {
    flex: 1.8,
    flexDirection: "row",
    gap: 10,
  },
  divGeral: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#333333",
  },
  div1: {
    flex: 1.3,
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#333333",
  },
  img: {
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    // ALTERADO: Opacidade reduzida para 0.25 e centralização adicionada
    backgroundColor: "rgba(0, 0, 0, 0.25)",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
  },
  textoG: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center",
  },
  textoP: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },
  botao: {
    marginTop: 30,
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  textoBotao: {
    color: "#000000",
    fontWeight: "bold",
    fontSize: 16,
  },
});
