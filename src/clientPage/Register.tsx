import { Button, PasswordInput, TextInput, Stack, Anchor } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { registerUser } from "../services/chatService";
import { IconCheck } from "@tabler/icons-react";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validate: {
      name: (value = "") =>
        value.trim().length >= 2 ? null : "Name must be at least 2 characters",
      email: (value) =>
        /^\S+@\S+\.\S+$/.test(value) ? null : "Please enter a valid email",

      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",

      confirmPassword: (value, values) =>
        value === values.password ? null : "Passwords do not match",
    },
  });

  const handleRegister = async (values: typeof form.values) => {
    setLoading(true);
    console.log("Registering user with values:", values);
    try {
      const response = await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
      });

      notifications.show({
        title: "Account created",
        message:
          response.message || "Your account has been created successfully",
        color: "green",
        icon: <IconCheck size={16} />,
      });

      navigate("/login");
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "An error occurred while creating your account",
        color: "red",
        icon: <IconCheck size={16} />,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Register with us" description="Create your account">
      <form
        onSubmit={(e) => {
          console.log("Form submitted", form.values);
          form.onSubmit(handleRegister)(e);
        }}
      >
        <Stack>
          <TextInput
            label="Full Name"
            placeholder="John Doe"
            key={form.key("name")}
            {...form.getInputProps("name")}
          />
          <TextInput
            label="Email address"
            placeholder="example@gmail.com"
            key={form.key("email")}
            {...form.getInputProps("email")}
          />

          <PasswordInput
            label="Password"
            placeholder="Create password"
            key={form.key("password")}
            {...form.getInputProps("password")}
          />

          <PasswordInput
            label="Confirm password"
            placeholder="Repeat password"
            key={form.key("confirmPassword")}
            {...form.getInputProps("confirmPassword")}
          />

          <Button type="submit" loading={loading} size="md" radius="md">
            Create Account
          </Button>

          <Anchor href="/login" ta="center" size="sm">
            Already have an account? Login
          </Anchor>
        </Stack>
      </form>
    </AuthCard>
  );
}
