import React, { createContext, useContext, useState, useEffect } from "react";
import { checkCredentials, type User } from "./userList";

// eto yung parang parameters ng buong function
interface UserContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
}

// createContext then what type of context yung gagawin
export const UserContext = createContext<UserContextType | undefined>(
  undefined
);

// .Provider property na niconvert to UserProvider para one access nalang
// then yung nasa loob is mga exported functions can be access with { variableName } > see example in /pathLayout/StudentPathLayout.tsx
export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // loading for slow render

  // runs on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // stop loading after user info is loaded to handle routing lang
  }, []);

  // dummy login function eto babaguhin mo
  const login = (email: string, password: string) => {
    const foundUser = checkCredentials(email, password);
    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    // Leave this as is pang save sa localStorage lang to
    localStorage.setItem("user", JSON.stringify(foundUser));
    setUser(foundUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export function useUserContext() {
  const context = useContext(UserContext);
  if (!context)
    throw new Error("useUserContext must be used inside a <UserProvider>");
  return context;
}
