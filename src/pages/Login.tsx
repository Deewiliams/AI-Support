import { Button, PasswordInput, TextInput, Anchor, Stack } from "@mantine/core";

import { useState } from "react";

import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);

    try {
      console.log("Login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      description="Login to continue chatting with support"
    >
      <Stack>
        <TextInput label="Email" placeholder="example@gmail.com" />

        <PasswordInput label="Password" placeholder="Your password" />

        <Anchor size="sm">Forgot password?</Anchor>

        <Button loading={loading} onClick={handleLogin} fullWidth>
          Login
        </Button>

        <Anchor href="/register" ta="center" size="sm">
          Don't have an account? Register
        </Anchor>
      </Stack>
    </AuthLayout>
  );
}
