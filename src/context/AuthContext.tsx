import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import api from "../api/axios";
import type { AuthResponse, User } from "../types/auth";
import { createChat } from "../services/chatService";


interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  loadingChat: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  handNewChat: () => Promise<void>;
  chatId: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [chatId, setChatId] = useState("");

  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  const [loading, setLoading] = useState(true);
  const [loadingChat, setLoadingChat] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await api.post<AuthResponse>("/auth/login", {
      email,
      password,
    });

    const data = response.data;
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await api.post<AuthResponse>("/auth/register", {
      name,
      email,
      password,
    });

    const data = response.data;
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem("token");
      console.log("user token", token);

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/user/profile");
        console.log("profile details:;", response);

        setUser(response.data);
      } catch (error) {
        logout();
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const handNewChat = async () => {
    try {
      setLoadingChat(true);
      const chat = await createChat();
      setChatId(chat._id);
      console.log("chat", chat);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingChat(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        loadingChat,
        login,
        register,
        logout,
        handNewChat,
        chatId,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
