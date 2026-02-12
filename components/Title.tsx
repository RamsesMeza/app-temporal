import { StyleSheet, Text, View } from "react-native";

interface Props {
  title: string;
}
export function Title(objeto: Props) {
  return (
    <View>
      <Text style={styles.text}>{objeto.title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 40,
    color: "#609f1cff",
    fontWeight: "bold",
    textAlign: "right",
  },
});
