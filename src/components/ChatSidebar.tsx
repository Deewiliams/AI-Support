import { Button, Stack, Title, Text } from "@mantine/core";

export default function ChatSidebar() {
  return (
    <>
      <Stack p="md">
        <Title order={3}>🤖 Support AI</Title>

        <Button>+ New Chat</Button>

        <Text c="dimmed">My Conversations</Text>

        <Button variant="subtle">Order Problem</Button>

        <Button variant="subtle">Payment Issue</Button>

        <Button variant="subtle">Account Help</Button>
      </Stack>
    </>
  );
}
