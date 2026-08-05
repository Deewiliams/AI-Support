import { Card, Text, Title } from "@mantine/core";

interface Props {
  title: string;
  value: string;
}

export default function StatCard({ title, value }: Props) {
  return (
    <Card shadow="sm" radius="md">
      <Text c="dimmed" size="sm">
        {title}
      </Text>

      <Title order={2} mt="sm">
        {value}
      </Title>
    </Card>
  );
}
