import React from "react";
import { Tree, TreeNode } from "react-organizational-chart";
import { Box, Typography } from "@mui/material";

const Node = ({ name, title }) => (
  <Box
    sx={{
      border: "2px solid #0D47A1",
      borderRadius: 1,
      p: 1,
      backgroundColor: "#E3F2FD",
      textAlign: "center",
      minWidth: 10,
    }}
  >
    <Typography fontWeight="bold">{name}</Typography>
    {title && (
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
    )}
  </Box>
);

export default function StaffStructure() {
  return (
    <Tree
      lineWidth="2px"
      lineColor="#0D47A1"
      lineBorderRadius="2px"
      label={<Node name="Dr.Vijay Kumar" title="Principal" />}
    >

      {/* HOD - CSE */}
      <TreeNode label={<Node name="Mr. Basavaraj" title="HOD - CSE" />}>
      </TreeNode>

      {/* HOD - EEE */}
      <TreeNode label={<Node name="Mr. Sandeep kumar" title="HOD - EEE" />}>
      </TreeNode>

      {/* HOD - AET */}
      <TreeNode label={<Node name="Mr. Chandrasekhar" title="HOD - AET" />}>
       
      </TreeNode>

    </Tree>
  );
}