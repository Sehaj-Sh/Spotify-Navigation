import { useLocalSearchParams } from "expo-router";
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function DetailsScreen() {
  const { title, image } = useLocalSearchParams<{ title: string; image: string }>();

  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} style={styles.image} />

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>Playlist • Live Stream</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert("Playing", String(title))}
      >
        <Text style={styles.buttonText}>PLAY</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    color: "#b3b3b3",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#1DB954",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 20,
  },
  buttonText: {
    color: "black",
    fontWeight: "bold",
  },
});