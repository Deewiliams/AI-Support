import { Box, Group, TextInput, Button, Paper } from "@mantine/core";

import { useState } from "react";

export default function ChatWindow() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<any[]>([]);

  const sendMessage = () => {
    setMessages([
      ...messages,
      {
        sender: "user",
        content: message,
      },
    ]);

    setMessage("");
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
        style={{
          flex: 1,
          overflowY: "auto",
        }}
        p="md"
      >
        {messages.map((msg, index) => (
          <Paper key={index} p="sm" mb="sm" withBorder>
            {msg.content}
          </Paper>
        ))}
      </Box>

      <Group>
        <TextInput
          flex={1}
          placeholder="Ask something..."
          value={message}
          onChange={(e) => setMessage(e.currentTarget.value)}
        />

        <Button onClick={sendMessage}>Send</Button>
      </Group>
    </Box>
  );
}
