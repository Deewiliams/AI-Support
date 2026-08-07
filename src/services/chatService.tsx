import api from "../api/axios";
import type { RegisterResponse } from "../types/auth";
import type {
  Chat,
  Message,
  MessageResponse,
  RecentChat,
  SendMessageResponse,
} from "../types/chat";

// Create new chat
export const createChat = async (): Promise<Chat> => {
  const response = await api.post("/chat/create");

  return response.data;
};

// Send message
export const sendMessage = async (
  chatId: string,
  message: string,
): Promise<MessageResponse> => {
  const response = await api.post("/chat/message", {
    chatId,
    message,
  });

  return response.data;
};

export const sendChatMessage = async (
  chatId: string,
  message: string,
): Promise<SendMessageResponse> => {
  const response = await api.post("/chat/message", {
    chatId,
    message,
  });

  return response.data;
};

export const getChats = async (chatId: string): Promise<Chat> => {
  const response = await api.get(`/chat/${chatId}`);

  return response.data;
};

export const getRecentChats = async (): Promise<RecentChat[]> => {
  const response = await api.get("/chat/recent");

  return response.data;
};

export const getChatMessages = async (chatId: string): Promise<Message[]> => {
  const response = await api.get(`/chat/${chatId}/messages`);

  return response.data;
};

export const registerUser = async (
  user: RegisterResponse,
): Promise<RegisterResponse> => {
  const response = await api.post("/auth/register", user);

  return response.data;
};
