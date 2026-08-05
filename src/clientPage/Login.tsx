import { Button, PasswordInput, TextInput, Stack, Anchor } from "@mantine/core";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

import AuthCard from "../components/AuthCard";

export default function Login() {
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);


  const handleLogin = async () => {
    const { email, password } = values;
    await login();
    email,
    password
  };

  // const handleLogin = async () => {
  //   setLoading(true);

  //   try {
  //     // connect API here

  //     console.log("Login");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <AuthCard
      title="Welcome back"
      description="Login to continue your support conversations"
    >
      <Stack>
        <TextInput
          label="Email address"
          placeholder="example@gmail.com"
          required

        />

        <PasswordInput label="Password" placeholder="Your password" required />

        <Anchor size="sm">Forgot password?</Anchor>

        <Button loading={loading} size="md" radius="md" onClick={handleLogin}>
          Login
        </Button>

        <Anchor href="/register" size="sm" ta="center">
          Don't have an account? Create account
        </Anchor>
      </Stack>
    </AuthCard>
  );
}
