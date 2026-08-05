import { Box, Group, TextInput, Button, Paper } from "@mantine/core";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:8000/api/chat";

export default function ChatWindow() {
  const { chatId } = useAuth();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/message`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          chatId,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data = await response.json();

      setMessages((prev) => [...prev, data.userMessage, data.assistantMessage]);

      setMessage("");
    } catch (error) {
      console.error(error);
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
              if (e.key === "Enter") sendMessage();
            }}
          />

          <Button onClick={sendMessage}>Send</Button>
        </Group>
      ) : null}
    </Box>
  );
}
