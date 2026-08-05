import { Group, Avatar, Text } from "@mantine/core";

export default function DashboardHeader() {
  return (
    <Group justify="space-between" px="md" h="100%">
      <Text fw={600}>Customer Support Dashboard</Text>

      <Group>
        <Avatar>DI</Avatar>

        <Text>Desire</Text>
      </Group>
    </Group>
  );
}
