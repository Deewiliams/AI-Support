import { Stack, Text, Button, Divider } from "@mantine/core";

import {
  IconMessage,
  IconUsers,
  IconSettings,
  IconRobot,
} from "@tabler/icons-react";

export default function DashboardSidebar() {
  return (
    <Stack p="md">
      <Text fw={700} size="xl">
        🤖 Support AI
      </Text>

      <Divider />

      <Button variant="light" leftSection={<IconRobot size={18} />}>
        Dashboard
      </Button>

      <Button variant="subtle" leftSection={<IconMessage size={18} />}>
        Chats
      </Button>

      <Button variant="subtle" leftSection={<IconUsers size={18} />}>
        Customers
      </Button>

      <Button variant="subtle" leftSection={<IconSettings size={18} />}>
        Settings
      </Button>
    </Stack>
  );
}
