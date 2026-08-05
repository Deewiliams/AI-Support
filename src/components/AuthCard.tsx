import { Center, Paper, Stack, Title, Text } from "@mantine/core";

import { ReactNode } from "react";

interface AuthCardProps {
  children: ReactNode;
  title: string;
  description: string;
}

export default function AuthCard({
  children,
  title,
  description,
}: AuthCardProps) {
  return (
    <Center mih="100vh" bg="gray.1">
      <Paper w={430} p="xl" radius="lg" shadow="md">
        <Stack gap="lg">
          <Stack gap={4}>
            <Title ta="center" order={2}>
              🤖 Support AI
            </Title>

            <Text ta="center" c="dimmed">
              {title}
            </Text>

            <Text ta="center" size="sm" c="dimmed">
              {description}
            </Text>
          </Stack>

          {children}
        </Stack>
      </Paper>
    </Center>
  );
}
