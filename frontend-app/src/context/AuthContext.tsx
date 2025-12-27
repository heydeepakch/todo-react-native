import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [token, setTokenState] = useState<string | null>(null);

  const setToken = async (newToken: string | null) => {
    if (newToken) await AsyncStorage.setItem("token", newToken);
    else await AsyncStorage.removeItem("token");
    setTokenState(newToken);
  };

  useEffect(() => {
    const loadToken = async () => {
      const saved = await AsyncStorage.getItem("token");
      if (saved) setTokenState(saved);
    };
    loadToken();
  }, []);

  return (
    <AuthContext.Provider value={{ token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};
