import { Box, Group, TextInput, Button, Paper } from "@mantine/core";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { sendChatMessage } from "../services/chatService";

export default function ChatWindow() {
  const { chatId, messages, setMessages } = useAuth();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  console.log("messages", messages);
  const handleSendMessage = async () => {
    if (!message.trim()) return;

    try {
      setLoading(true);

      const response = await sendChatMessage(chatId, message);

      setMessages((prev) => [
        ...prev,
        response.userMessage,
        response.assistantMessage,
      ]);

      setMessage("");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      h="90vh"
      style={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        p="md"
        style={{
          flex: 1,
          overflowY: "auto",
        }}
      >
        {messages.map((msg) => (
          <Paper
            key={msg._id}
            p="sm"
            mb="sm"
            withBorder
            style={{
              maxWidth: "70%",
              marginLeft: msg.sender === "user" ? "auto" : 0,
            }}
          >
            {msg.content}
          </Paper>
        ))}
      </Box>
      {chatId ? (
        <Group>
          <TextInput
            flex={1}
            placeholder="Ask something..."
            value={message}
            onChange={(e) => setMessage(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage();
            }}
          />

          <Button onClick={handleSendMessage} loading={loading}>
            Send
          </Button>
        </Group>
      ) : null}
    </Box>
  );
}
