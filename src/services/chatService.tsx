import api from "../api/axios";

interface Chat {
  _id: string;
  title: string;
  createdAt: string;
}

interface ChatMessage {
  chatId: string;
  sender: "user" | "assistant";
  content: string;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

interface MessageResponse {
  userMessage: ChatMessage;
  assistantMessage: ChatMessage;
}

interface ChatMessage {
  chatId: string;
  sender: "user" | "assistant";
  content: string;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

interface SendMessageResponse {
  userMessage: ChatMessage;
  assistantMessage: ChatMessage;
}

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
