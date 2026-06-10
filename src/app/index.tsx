import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function TextInputDemo() {
  const [name, setName] = useState("");

  return (
    <View style={s.container}>
      <Text style={s.label}>const [name, setName] = useState("")</Text>

      <TextInput
        style={s.input}
        placeholder="Type something..."
        value={name}
        onChangeText={setName}
      />

      <Text style={s.output}>You typed: {name}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { padding: 24, paddingTop: 64 },
  label: { fontFamily: "Courier", fontSize: 13, marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },
  output: { fontSize: 15 },
});
