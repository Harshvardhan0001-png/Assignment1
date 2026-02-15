import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const EMAIL = "intern@demo.com";
const PASSWORD = "intern123";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("rememberUser");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const login = (email, password, remember) => {
    if (email === EMAIL && password === PASSWORD) {
      const userData = { email };
      setUser(userData);
      if (remember) {
        localStorage.setItem("rememberUser", JSON.stringify(userData));
      }
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("rememberUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
