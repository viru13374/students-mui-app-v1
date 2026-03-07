import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";
import StatsSection from "../components/StatsSection";
import StaffStructure from "../components/StaffStructure";

import csImg from "../assets/cs.jpeg";
import aetImg from "../assets/aet.jpeg";
import eeeImg from "../assets/eee.jpeg";
import logoImg from "../assets/newclglogo.png";
import principalImg from "../assets/principal.jpg";
import aicteImg from "../assets/aicte.png";
import dteImg from "../assets/dte.png";

const AboutCollege = () => {
  const programs = [
    { name: "Computer Science Engineering [CSE]", img: csImg },
    { name: "Alternative Energy Technology [AET]", img: aetImg },
    { name: "Electrical & Electronics Engineering [EEE]", img: eeeImg },
  ];

  return (
    <Box sx={{ py: 8, px: 4, background: "linear-gradient(135deg,#f5f7fa,#e4ecf7)" }}>

      {/* ABOUT SECTION */}
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={3} textAlign="center">
          <Box component="img" src={logoImg} sx={{ width: 200 }} />
        </Grid>
        <Grid item xs={12} md={9}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Government Polytechnic Gunnal
          </Typography>
          <Typography color="text.secondary">
            Approved by <strong>AICTE</strong> and affiliated to the Department of Technical Education, Karnataka. We provide quality diploma education with a strong focus on practical learning, <br></br>  skill development, and industry-oriented training to prepare students for successful careers.
          </Typography>
        </Grid>
      </Grid>

      {/* PRINCIPAL SECTION */}
      <Box mt={8}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={4} textAlign="center">
            <Box component="img" src={principalImg}
              sx={{ width: 220, borderRadius: "50%", boxShadow: 4 }} />
            <Typography variant="h6" mt={2} fontWeight="bold">
              Dr. Vijay Kumar
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Principal
            </Typography>
          </Grid>

          <Grid item xs={12} md={8}>
            <Typography variant="h5" fontWeight="bold">
              Principal's Message
            </Typography>
            <Typography mt={2} color="text.secondary" sx={{ lineHeight: 1.8 }}>
              Our mission is to provide excellent technical education,
              promote innovation and prepare students for successful careers.
            </Typography>
          </Grid>
        </Grid>
      </Box>
<center> 
      {/* PROGRAMS */}
      <Box mt={8}>
        
        <Typography variant="h5" textAlign="center" fontWeight="bold" mb={4}>
          Departments & Programs
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {programs.map((program, index) => (
            <Grid item xs={12} md={4} key={index} align="center">
              <Paper sx={{
                borderRadius: 3,
                overflow: "hidden",
                transition: "0.4s",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: 6,
                }
              }}>
                <Box component="img" src={program.img}
                  sx={{ width: "100%", height: 200, objectFit: "cover" }} />
                <Typography textAlign="center" p={2} fontWeight="bold">
                  {program.name}
                </Typography>
              </Paper>
            </Grid>
          ))}
          
        </Grid>
      </Box>
</center>
      {/* ORGANIZATIONAL STRUCTURE */}
      <Box mt={8} textAlign="center">
        <Typography variant="h5" fontWeight="bold" mb={4}>
          Organizational Structure
        </Typography>
        <StaffStructure />
      </Box>

      {/* ACCREDITATION */}
      <Box mt={10} textAlign="center">
        <Typography variant="h5" fontWeight="bold" mb={4}>
          Accreditation & Affiliation
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          <Grid item>
            <Box component="img" src={aicteImg} sx={{ height: 150 }} />
          </Grid>
          <Grid item>
            <Box component="img" src={dteImg} sx={{ height: 150 }} />
          </Grid>
        </Grid>
      </Box>

      {/* STATS */}
      <Box mt={10}>
        <Typography variant="h5" textAlign="center" fontWeight="bold" mb={4}>
          College Statistics
        </Typography>
        <StatsSection />
      </Box>

    </Box>
  );
};

export default AboutCollege;