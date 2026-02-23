import React from "react";
import { Paper, Typography, List, ListItem } from "@mui/material";

const branches = [
  { name: "Computer Science (CSE)", semesters: [1,2,3,4,5,6] },
  { name: "Alternative Energy Technology (AET)", semesters: [1,2,3,4,5,6] },
  { name: "Electrical & Electronics Engineering (EEE)", semesters: [1,2,3,4,5,6] }
];

export default function AcademicStructure() {
  return (
    <>
      <Typography variant="h5" mb={3}>
        Academic Structure
      </Typography>

      {branches.map((branch, index) => (
        <Paper key={index} sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6">{branch.name}</Typography>
          <List>
            {branch.semesters.map((sem) => (
              <ListItem key={sem}>
                Semester {sem}
              </ListItem>
            ))}
          </List>
        </Paper>
      ))}
    </>
  );
}