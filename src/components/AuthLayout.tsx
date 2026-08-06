import { Center, Paper, Stack, Title, Text } from "@mantine/core";


interface Props {
  children: React.ReactNode;
  title: string;
  description: string;
}

export default function AuthLayout({ children, title, description }: Props) {
  return (
    <Center mih="100vh" bg="gray.1">
      <Paper shadow="md" radius="lg" p="xl" w={420}>
        <Stack>
          <Title order={2} ta="center">
            🤖 Support AI
          </Title>

          <Text c="dimmed" ta="center">
            {title}
          </Text>

          <Text size="sm" c="dimmed" ta="center">
            {description}
          </Text>

          {children}
        </Stack>
      </Paper>
    </Center>
  );
}
