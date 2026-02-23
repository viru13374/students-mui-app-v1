import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography
} from "@mui/material";
import logo from "./assets/newclglogo.png"; // Ensure you have the logo image in the specified path

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Box
    
    >
      <Paper
        sx={{
          p: 4,
          width: 380,
          borderRadius: 4,
          textAlign: "center"
        }}
        elevation={8}
      >
        {/* College Logo */}
        <Box
          component="img"
          src={logo}
          alt="College Logo"
          sx={{ width: 200, mb: 2 }}
        />

        {/* College Name */}
        <Typography variant="h6" fontWeight="bold">
      Well come to Login Portal
        </Typography>


        {/* Username */}
        <TextField
          fullWidth
          label="Username"
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password */}
        <TextField
          fullWidth
          type="password"
          label="Password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Login Button */}
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2, borderRadius: 2 }}
          onClick={() => onLogin(username, password)}
        >
          Login
        </Button>
      </Paper>
    </Box>
  );
}