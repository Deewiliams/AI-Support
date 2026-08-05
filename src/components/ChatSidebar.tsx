import { Button, Stack, Title, Text } from "@mantine/core";
import { useAuth } from "../context/AuthContext";

export default function ChatSidebar() {
  const { handNewChat, chatId, loadingChat } = useAuth();
  console.log("chatId", chatId);
  return (
    <>
      <Stack p="md">
        <Title order={3}>🤖 Support AI</Title>

        <Button onClick={handNewChat} loading={loadingChat}>
          {" "}
          + New chat
        </Button>

        <Text c="dimmed">My Conversations</Text>

        <Button variant="subtle">Order Problem</Button>

        <Button variant="subtle">Payment Issue</Button>

        <Button variant="subtle">Account Help</Button>
      </Stack>
    </>
  );
}
