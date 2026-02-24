// src/dashboards/AdminDashboard.js
import React, { useState, useMemo } from "react";
import {
  Box, Typography, TextField, Button,
  Paper, Table, TableHead, TableRow,
  TableCell, TableBody, TableContainer,
  Grid, MenuItem,
  Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, Select
} from "@mui/material";
import { Pie, Bar } from "react-chartjs-2";
import { subjectData } from "../data/subjectData";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  ArcElement, BarElement, Tooltip, Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, ArcElement, BarElement, Tooltip, Legend);

export default function AdminDashboard({ users = [], setUsers, activeTab }) {
  const safeUsers = Array.isArray(users) ? users : [];

  // ================= STATE =================
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState("student");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");

  // ================= DASHBOARD FILTER =================
  const [selectedBranch, setSelectedBranch] = useState(subjectData[0]?.branch || "");
  const [selectedSemester, setSelectedSemester] = useState(1);

  // --------------------- Add User ---------------------
  const handleAddUser = () => {
    let isValid = true;

    if (!newUsername.trim()) {
      setUsernameError("Username is required");
      isValid = false;
    } else setUsernameError("");

    if (!newPassword.trim()) {
      setPasswordError("Password is required");
      isValid = false;
    } else if (newPassword.length < 4) {
      setPasswordError("Password must be at least 4 characters");
      isValid = false;
    } else setPasswordError("");

    if (!isValid) return;

    const exists = safeUsers.find(u => u.username === newUsername);
    if (exists) {
      setUsernameError("User already exists");
      return;
    }

    const newUser = {
      username: newUsername,
      password: newPassword,
      role: newRole,
      semester: newRole === "student" ? selectedSemester : null,
      branch: newRole === "student" ? selectedBranch : null
    };

    const updated = [...safeUsers, newUser];
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));

    setNewUsername("");
    setNewPassword("");
    setUsernameError("");
    setPasswordError("");

    window.alert(`User "${newUser.username}" added successfully!`);
  };

  // --------------------- Delete User ---------------------
  const handleDeleteClick = (username) => {
    setSelectedUser(username);
    setOpenDialog(true);
  };

  const confirmDelete = () => {
    const updated = safeUsers.filter(u => u.username !== selectedUser);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setOpenDialog(false);
    setSelectedUser(null);
    window.alert(`User "${selectedUser}" deleted successfully!`);
  };

  const cancelDelete = () => {
    setOpenDialog(false);
    setSelectedUser(null);
  };

  // ================= FILTERED USERS =================
  const filteredUsers = useMemo(
    () => safeUsers.filter(u =>
      (u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.role.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (u.role !== "student" || (u.semester === selectedSemester && u.branch === selectedBranch))
    ),
    [safeUsers, searchQuery, selectedBranch, selectedSemester]
  );

  // ================= DASHBOARD CHART DATA =================
  const roleCounts = safeUsers.reduce(
    (acc, u) => {
      if (u.role === "student") {
        if (u.branch === selectedBranch && u.semester === selectedSemester) acc.student += 1;
      } else acc[u.role] = (acc[u.role] || 0) + 1;
      return acc;
    },
    { admin: 0, teacher: 0, student: 0 }
  );

  const chartData = {
    labels: ["Admins", "Teachers", "Students"],
    datasets: [
      {
        label: "Users",
        data: [roleCounts.admin, roleCounts.teacher, roleCounts.student],
        backgroundColor: ["#3f51b5", "#f50057", "#ff9800"]
      }
    ]
  };

  // ================= TABS =================
  if (activeTab === "Dashboard") {
    return (
      <Box>
        <Typography variant="h5" mb={3}>Admin Dashboard</Typography>

        {/* Branch & Semester Filters */}
        <Box display="flex" gap={2} mb={3}>
          <Select value={selectedBranch} onChange={e => setSelectedBranch(e.target.value)}>
            {subjectData.map(b => (
              <MenuItem key={b.branch} value={b.branch}>{b.branch}</MenuItem>
            ))}
          </Select>

          <Select value={selectedSemester} onChange={e => setSelectedSemester(Number(e.target.value))}>
            {[1,2,3,4,5,6].map(s =>
              <MenuItem key={s} value={s}>Semester {s}</MenuItem>
            )}
          </Select>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p:2 }}>
              <Typography mb={1}>Users Distribution (Pie)</Typography>
              <Pie data={chartData} />
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p:2 }}>
              <Typography mb={1}>Users Count (Bar)</Typography>
              <Bar data={chartData} />
            </Paper>
          </Grid>
        </Grid>
      </Box>
    );
  }

  if (activeTab === "Add User") {
    return (
      <Box>
        <Typography variant="h5" mb={2}>Add User</Typography>

        <Box display="flex" gap={2} mb={3}>
          <TextField
            label="Username"
            value={newUsername}
            onChange={e => setNewUsername(e.target.value)}
            error={Boolean(usernameError)}
            helperText={usernameError}
          />

          <TextField
            type="password"
            label="Password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            error={Boolean(passwordError)}
            helperText={passwordError}
          />

          <Select value={newRole} onChange={e => setNewRole(e.target.value)}>
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="teacher">Teacher</MenuItem>
            <MenuItem value="student">Student</MenuItem>
          </Select>

          {/* Branch and Semester removed from form, handled in dashboard filters */}
          <Button variant="contained" onClick={handleAddUser}>Add</Button>
        </Box>

        <TextField
          fullWidth
          placeholder="Search by username or role"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          margin="normal"
        />

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Username</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Semester</TableCell>
                <TableCell>Branch</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map(u => (
                <TableRow key={u.username}>
                  <TableCell>{u.username}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>{u.semester || "-"}</TableCell>
                  <TableCell>{u.branch || "-"}</TableCell>
                  <TableCell>
                    <Button
                      color="error"
                      variant="contained"
                      onClick={() => handleDeleteClick(u.username)}
                    >Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Delete Dialog */}
        <Dialog open={openDialog} onClose={cancelDelete}>
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this user?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={cancelDelete}>Cancel</Button>
            <Button onClick={confirmDelete} color="error" variant="contained">Delete</Button>
          </DialogActions>
        </Dialog>
      </Box>
    );
  }

  if (activeTab === "Manage Users") {
    return (
      <Box>
        <Typography variant="h5" mb={2}>Manage Users</Typography>

        <TextField
          fullWidth
          placeholder="Search by username or role"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          margin="normal"
        />

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Username</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Semester</TableCell>
                <TableCell>Branch</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map(u => (
                <TableRow key={u.username}>
                  <TableCell>{u.username}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>{u.semester || "-"}</TableCell>
                  <TableCell>{u.branch || "-"}</TableCell>
                  <TableCell>
                    <Button
                      color="error"
                      variant="contained"
                      onClick={() => handleDeleteClick(u.username)}
                    >Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Delete Dialog */}
        <Dialog open={openDialog} onClose={cancelDelete}>
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this user?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={cancelDelete}>Cancel</Button>
            <Button onClick={confirmDelete} color="error" variant="contained">Delete</Button>
          </DialogActions>
        </Dialog>
      </Box>
    );
  }

  return <Typography>Welcome Admin</Typography>;
}