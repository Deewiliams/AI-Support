import { Button, PasswordInput, TextInput, Stack, Anchor } from "@mantine/core";

import { useState } from "react";

import AuthCard from "../components/AuthCard";

export default function Register() {
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);

    try {
      // connect API here

      console.log("Register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Create your account"
      description="Join our AI customer support platform"
    >
      <Stack>
        <TextInput label="Full name" placeholder="John Doe" required />

        <TextInput
          label="Email address"
          placeholder="example@gmail.com"
          required
        />

        <PasswordInput
          label="Password"
          placeholder="Create password"
          required
        />

        <PasswordInput
          label="Confirm password"
          placeholder="Repeat password"
          required
        />

        <Button
          loading={loading}
          size="md"
          radius="md"
          onClick={handleRegister}
        >
          Create Account
        </Button>

        <Anchor href="/login" ta="center" size="sm">
          Already have an account? Login
        </Anchor>
      </Stack>
    </AuthCard>
  );
}
