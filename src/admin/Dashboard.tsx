import {
  AppShell,
  Grid,
  Card,
  Text,
  Title,
  Group,
  Badge,
  Stack,
} from "@mantine/core";
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardHeader from "../components/DashboardHeader";
import StatCard from "../components/StatCard";

// import DashboardSidebar from "../components/DashboardSidebar";
// import DashboardHeader from "../components/DashboardHeader";

export default function Dashboard() {
  return (
    <AppShell
      navbar={{
        width: 260,
        breakpoint: "sm",
      }}
      header={{
        height: 70,
      }}
      padding="md"
    >
      <AppShell.Navbar>
        <DashboardSidebar />
      </AppShell.Navbar>

      <AppShell.Header>
        <DashboardHeader />
      </AppShell.Header>

      <AppShell.Main>
        <Stack>
          <Title order={2}>Welcome back 👋</Title>

          <Text c="dimmed">Here is your customer support overview.</Text>

          <Grid mt="lg">
            <Grid.Col span={{ base: 12, md: 4 }}>
              <StatCard title="Total Chats" value="1,240" />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 4 }}>
              <StatCard title="Customers" value="540" />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 4 }}>
              <StatCard title="Open Tickets" value="35" />
            </Grid.Col>
          </Grid>

          <Card shadow="sm" radius="md" mt="xl">
            <Title order={4}>Recent Conversations</Title>

            <Stack mt="md">
              <Group justify="space-between">
                <div>
                  <Text fw={500}>John Smith</Text>

                  <Text size="sm" c="dimmed">
                    Where is my order?
                  </Text>
                </div>

                <Badge color="red">Open</Badge>
              </Group>

              <Group justify="space-between">
                <div>
                  <Text fw={500}>Sarah</Text>

                  <Text size="sm" c="dimmed">
                    Payment failed
                  </Text>
                </div>

                <Badge color="green">Resolved</Badge>
              </Group>
            </Stack>
          </Card>
        </Stack>
      </AppShell.Main>
    </AppShell>
  );
}
