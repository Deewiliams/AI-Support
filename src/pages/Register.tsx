import { Button, PasswordInput, TextInput, Anchor, Stack } from "@mantine/core";

import { useState } from "react";

import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);

    try {
      // API call here

      console.log("Register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      description="Join our AI customer support platform"
    >
      <Stack>
        <TextInput label="Full Name" placeholder="John Doe" />

        <TextInput label="Email" placeholder="example@gmail.com" />

        <PasswordInput label="Password" placeholder="Your password" />

        <PasswordInput label="Confirm Password" placeholder="Repeat password" />

        <Button loading={loading} onClick={handleRegister} fullWidth mt="md">
          Create Account
        </Button>

        <Anchor ta="center" size="sm" href="/login">
          Already have an account? Login
        </Anchor>
      </Stack>
    </AuthLayout>
  );
}
