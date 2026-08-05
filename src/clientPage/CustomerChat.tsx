import { AppShell } from "@mantine/core";

import ChatSidebar from "../components/ChatSidebar";
import ChatWindow from "../components/ChatWindow";

export default function CustomerChat() {
  return (
    <AppShell
      navbar={{
        width: 300,
        breakpoint: "sm",
      }}
      padding="md"
    >
      <AppShell.Navbar>
        <ChatSidebar />
      </AppShell.Navbar>

      <AppShell.Main>
        <ChatWindow />
      </AppShell.Main>
    </AppShell>
  );
}
