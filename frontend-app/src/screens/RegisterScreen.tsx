import React, { useState, useContext } from "react";
import { View, TextInput, Button, Text } from "react-native";
import { api } from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function RegisterScreen() {
  const { setToken } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    const res = await api.post("/auth/register", { email, password });
    setToken(res.data.token);
  };

  return (
    <View>
      <Text>Register</Text>
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Password" secureTextEntry onChangeText={setPassword} />
      <Button title="Register" onPress={register} />
    </View>
  );
}
