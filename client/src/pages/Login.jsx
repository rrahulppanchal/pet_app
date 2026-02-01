import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Button, Paper, Stack, TextField, Typography } from "@mui/material";

import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ maxWidth: 520, mx: "auto", p: 4 }}>
      <Stack spacing={3} component="form" onSubmit={handleSubmit}>
        <Typography variant="h4" fontWeight={700}>
          Welcome back
        </Typography>
        <TextField
          label="Email"
          type="email"
          value={form.email}
          onChange={(event) => handleChange("email", event.target.value)}
          required
        />
        <TextField
          label="Password"
          type="password"
          value={form.password}
          onChange={(event) => handleChange("password", event.target.value)}
          required
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button variant="contained" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
      </Stack>
    </Paper>
  );
};

export default Login;
