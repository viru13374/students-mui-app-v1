import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography
} from "@mui/material";
import logo from "./assets/newclglogo.png";

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleLogin = () => {
    let isValid = true;

    // Username validation
    if (!username.trim()) {
      setUsernameError("Username is required");
      isValid = false;
    } else {
      setUsernameError("");
    }

    // Password validation
    if (!password.trim()) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      isValid = false;
    } else {
      setPasswordError("");
    }

    if (isValid) {
      onLogin(username, password);
    }
  };

  return (
    <Box>
      <Paper
        sx={{
          p: 4,
          width: 380,
          borderRadius: 4,
          textAlign: "center"
        }}
        elevation={8}
      >
        <Box
          component="img"
          src={logo}
          alt="College Logo"
          sx={{ width: 200, mb: 2 }}
        />

        <Typography variant="h6" fontWeight="bold">
          Welcome to Login Portal
        </Typography>

        <TextField
          fullWidth
          label="Username"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={Boolean(usernameError)}
          helperText={usernameError}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={Boolean(passwordError)}
          helperText={passwordError}
        />
   
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2, borderRadius: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </Paper>
    </Box>
  );
}