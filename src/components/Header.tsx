import { Group, Avatar, Text } from "@mantine/core";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user} = useAuth();

  return (
    <Group justify="space-between" px="md" h="100%">
      <Text fw={600}>Customer Support Dashboard</Text>

      <Group>
        <Avatar>{user?.name.charAt(0)}</Avatar>

        <Text>{user?.name}</Text>
      </Group>
    </Group>
  );
}
