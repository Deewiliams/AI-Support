export interface Message {
  _id: string;
  sender: "user" | "assistant";
  content: string;
  createdAt: string;
}
