export interface Message {
  _id: string;
  sender: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface Chat {
  _id: string;
  title: string;
  createdAt: string;
}

export interface ChatMessage {
  chatId: string;
  sender: "user" | "assistant";
  content: string;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface MessageResponse {
  userMessage: ChatMessage;
  assistantMessage: ChatMessage;
}

export interface ChatMessage {
  chatId: string;
  sender: "user" | "assistant";
  content: string;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageResponse {
  userMessage: ChatMessage;
  assistantMessage: ChatMessage;
}

export interface RecentChat {
  _id: string;
  userId: string;
  title?: string;
  lastMessage: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  _id: string;
  chatId: string;
  sender: "user" | "assistant";
  content: string;
  createdAt: string;
  updatedAt: string;
}
