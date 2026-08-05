import {
  Button,
  PasswordInput,
  TextInput,
  Stack,
  Anchor,
  Alert,
} from "@mantine/core";
import { useState } from "react";
import { useForm } from "@mantine/form";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthCard from "../components/AuthCard";
import { IconAlertCircle } from "@tabler/icons-react";

export default function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const form = useForm({
    mode: "controlled",

    initialValues: {
      email: "",
      password: "",
    },

    validate: {
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Please enter a valid email address",

      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const handleLogin = async (values: { email: string; password: string }) => {
    console.log("handleLogin:::");
    try {
      setLoading(true);

      setError("");
      console.log("login:::", values);
      const response = await login(values.email, values.password);
      console.log("login:::", response);

      navigate("/chat");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Welcome back"
      description="Login to continue your support conversations"
    >
      <form
        onSubmit={form.onSubmit((values) => {
          console.log("FORM VALUES:", values);
          handleLogin(values);
        })}
      >
        <Stack gap="md">
          {error && (
            <Alert icon={<IconAlertCircle />} color="red">
              {error}
            </Alert>
          )}

          <TextInput
            label="Email address"
            placeholder="example@gmail.com"
            // required
            {...form.getInputProps("email")}
          />

          <PasswordInput
            label="Password"
            placeholder="Your password"
            // required
            {...form.getInputProps("password")}
          />

          <Anchor size="sm" component={Link} to="/forgot-password">
            Forgot password?
          </Anchor>

          <Button
            type="submit"
            loading={loading}
            size="md"
            radius="md"
            fullWidth
          >
            Login
          </Button>

          <Anchor component={Link} to="/register" size="sm" ta="center">
            Don't have an account? Create account
          </Anchor>
        </Stack>
      </form>
    </AuthCard>
  );
}
