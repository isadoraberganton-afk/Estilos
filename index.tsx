import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.titulo}>Painel de Páginas</Text>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina2")}
        >
          <Text style={styles.txtBotao}>Página 2</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina3")}
        >
          <Text style={styles.txtBotao}>Página 3</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina4")}
        >
          <Text style={styles.txtBotao}>Página 4</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina5")}
        >
          <Text style={styles.txtBotao}>Página 5</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina6")}
        >
          <Text style={styles.txtBotao}>Página 6</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina7")}
        >
          <Text style={styles.txtBotao}>Página 7</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina8")}
        >
          <Text style={styles.txtBotao}>Página 8</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina9")}
        >
          <Text style={styles.txtBotao}>Página 9</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina10")}
        >
          <Text style={styles.txtBotao}>Página 10</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina11")}
        >
          <Text style={styles.txtBotao}>Página 11</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina12")}
        >
          <Text style={styles.txtBotao}>Página 12</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina13")}
        >
          <Text style={styles.txtBotao}>Página 13</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina14")}
        >
          <Text style={styles.txtBotao}>Página 14</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina15")}
        >
          <Text style={styles.txtBotao}>Página 15</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina16")}
        >
          <Text style={styles.txtBotao}>Página 16</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina17")}
        >
          <Text style={styles.txtBotao}>Página 17</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina18")}
        >
          <Text style={styles.txtBotao}>Página 18</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina19")}
        >
          <Text style={styles.txtBotao}>Página 19</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina20")}
        >
          <Text style={styles.txtBotao}>Página 20</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => router.push("/pagina21")}
        >
          <Text style={styles.txtBotao}>Página 21</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c4def8",
  },
  content: {
    padding: 16,
    paddingTop: 60,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#212529",
    textAlign: "center",
    marginBottom: 24,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  botao: {
    width: "48%",
    backgroundColor: "#007AFF",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  txtBotao: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
