import { Title } from "@/components/Title";
import { StyleSheet, Text, View } from "react-native";

interface CardProps {
  name: string;
  department: string;
  globalGrade: number;
}
export function StudentCard(obj: CardProps) {
  return (
    <View style={styles.container}>
      <Title title={obj.name}></Title>
      <Text>{obj.department}</Text>
      <Text>{obj.globalGrade}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#000",
  },
});
