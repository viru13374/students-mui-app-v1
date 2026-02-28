// components/StatsSection.js
import React from "react";
import CountUp from "react-countup";
import { Box, Grid, Paper, Typography, useTheme } from "@mui/material";

export default function StatsSection() {

  const theme = useTheme();

  const stats = [
    { value: 97, suffix: "%", label: "Pass Percentage" },
    { value: 300, suffix: "+", label: "Students Enrolled" },
    { value: 10, suffix: "+", label: "Modern Labs" },
    { value: 20, suffix: "+", label: "Highly Educated Staff" }
  ];

  return (
    <Box
      sx={{
        py: 8,
        background:
          theme.palette.mode === "dark"
            ? "linear-gradient(135deg,#1e1e1e,#2c2c2c)"
            : "linear-gradient(135deg,#f5f7fa,#e4ecf7)"
      }}
    >
      <Grid container spacing={4} justifyContent="center">
        {stats.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 4,
                transition: "all 0.4s ease",
                cursor: "pointer",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0px 15px 40px rgba(0,0,0,0.2)"
                }
              }}
            >
              <Typography
                variant="h3"
                fontWeight="bold"
                color="primary"
              >
                <CountUp
                  end={item.value}
                  duration={3}
                  suffix={item.suffix}
                />
              </Typography>

              <Typography
                variant="subtitle1"
                mt={2}
                color="text.secondary"
              >
                {item.label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}