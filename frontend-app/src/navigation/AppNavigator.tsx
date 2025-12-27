import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { AuthContext } from "../context/AuthContext";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import TaskScreen from "../screens/TaskScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { token, setToken } = useContext(AuthContext);

  return (
    <Stack.Navigator>
      {token ? (
        <Stack.Screen
          name="Tasks"
          component={TaskScreen}
          options={{
            title: "My Tasks",
            headerRight: () => (
              <TouchableOpacity
                style={styles.logoutButton}
                onPress={() => setToken(null)}
              >
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            ),
          }}
        />
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  logoutButton: {
    marginRight: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  logoutText: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
