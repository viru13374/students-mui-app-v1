import React, { useEffect, useState } from "react";
import { Paper, Typography, List, ListItem, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
  }, []);

  const deleteUser = (id) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  return (
    <>
      <Typography variant="h5" mb={3}>
        Manage Users
      </Typography>

      <Paper sx={{ p: 2 }}>
        <List>
          {users.map((user) => (
            <ListItem
              key={user.id}
              secondaryAction={
                <IconButton onClick={() => deleteUser(user.id)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              {user.username} — {user.role}
            </ListItem>
          ))}
        </List>
      </Paper>
    </>
  );
}