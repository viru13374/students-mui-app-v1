import React from "react";
import { Container, Typography, Button } from "@mui/material";

export default function TeacherDashboard({ onLogout }) {
  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 3 }}>
        Teacher Dashboard
      </Typography>

      <Button
        variant="contained"
        color="error"
        sx={{ mt: 2 }}
        onClick={onLogout}
      >
        Logout
      </Button>
    </Container>
  );
}   