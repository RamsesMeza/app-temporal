import { StudentCard } from "@/components/StudentCard";
import { StyleSheet, View } from "react-native";
export default function IndexScreen() {
  return (
    <View style={styles.container}>
      <StudentCard name={"Ramses"} department={"ISC"} globalGrade={0} />
      <StudentCard name={"Maria"} department={"ISC"} globalGrade={0} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
