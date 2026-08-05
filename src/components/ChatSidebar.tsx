import { Button, Stack, Title, Text } from "@mantine/core";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { getChats, getRecentChats } from "../services/chatService";
import type { RecentChat } from "../types/chat";

export default function ChatSidebar() {
  const { handNewChat, chatId, loadingChat, loadChat } = useAuth();
  const [recentChats, setRecentChats] = useState<RecentChat[]>([]);

  const fetchChats = async () => {
    try {
      await getChats(chatId);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchRecentChats = async () => {
    try {
      const response = await getRecentChats();
      setRecentChats(response);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRecentChats();
  }, []);

  useEffect(() => {
    fetchChats();
  }, [chatId]);

  return (
    <>
      <Stack p="md">
        <Title order={3}>🤖 AI Support</Title>

        <Button onClick={handNewChat} loading={loadingChat}>
          {" "}
          + New chat
        </Button>

        <Text c="dimmed">Recent Chats</Text>

        {recentChats.map((chat) =>  (

          <Button
            key={chat._id}
            onClick={() => loadChat(chat._id)}
            variant="subtle"
          >
            {chat.lastMessage}
          </Button>
        ))}
      </Stack>
    </>
  );
}
