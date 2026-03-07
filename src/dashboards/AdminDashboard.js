// src/dashboards/AdminDashboard.js
import React, { useState, useMemo, useEffect } from "react";
import {
  Box, Typography, TextField, Button,
  Paper, Table, TableHead, TableRow,
  TableCell, TableBody, TableContainer,
  Grid, MenuItem,
  Dialog, DialogTitle, DialogContent,
  DialogContentText, DialogActions, Select,
  Modal,Snackbar,Alert ,CircularProgress}
 from "@mui/material";

import { Pie, Bar } from "react-chartjs-2";
import { subjectData } from "../data/subjectData";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

// 🔥 USERS API
const USERS_API = "https://699d9dfd83e60a406a46ea85.mockapi.io/users";

export default function AdminDashboard({ users = [], setUsers, activeTab }) {

  const safeUsers = Array.isArray(users) ? users : [];

  // ================= STATE =================
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState("student");

  const [open, setOpen] = React.useState(false);
  const [openSnackbar, setOpenSnackBar] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };
  
 const [loading, setLoading] = React.useState(false);
  

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedBranch, setSelectedBranch] = useState(subjectData[0]?.branch || "");
  const [selectedSemester, setSelectedSemester] = useState(1);
  
  

  // ================= FETCH USERS =================
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch(USERS_API);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // ================= ADD USER =================
  const handleAddUser = async () => {
    let isValid = true;
    setLoading(true)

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

    try {
      const res = await fetch(USERS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });

      const savedUser = await res.json();
      setUsers([...safeUsers, savedUser]);

      setNewUsername("");
      setNewPassword("");
      setOpen(false);
      setTimeout(() => {
        setLoading(false)
      }, 2000);
      
      setOpenSnackBar(true)
      setTimeout(() => {
      setOpenSnackBar(false)}, 10000)
      ;
    } catch (err) {
      console.error("Error adding user:", err);
    }
  };

  // ================= DELETE USER =================
  const handleDeleteClick = (username) => {
    setSelectedUser(username);
    setOpenDialog(true);
  };
  

  const confirmDelete = async () => {
      setLoading(true);

    try {
      const userToDelete = safeUsers.find(u => u.username === selectedUser);

      await fetch(`${USERS_API}/${userToDelete.id}`, {
        method: "DELETE"
      });

      const updated = safeUsers.filter(u => u.username !== selectedUser);
      setUsers(updated);

       setOpen(false);
      setTimeout(() => {
        setLoading(false)
      }, 2000);
      
      setOpenSnackBar(true)
      setTimeout(() => {
      setOpenSnackBar(false)}, 10000)
      ;
    } catch (err) {
      console.error("Error deleting user:", err);
    }

    setOpenDialog(false);
    setSelectedUser(null);
  };

  const cancelDelete = () => {
    setOpenDialog(false);
    setSelectedUser(null);
  };

  // ================= FILTER USERS =================
  const filteredUsers = useMemo(() =>
    safeUsers.filter(u =>
      (u.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
       u.role?.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (u.role !== "student" ||
        (u.semester === selectedSemester && u.branch === selectedBranch))
    ),
    [safeUsers, searchQuery, selectedBranch, selectedSemester]
  );

  // ================= CHART DATA =================
  const roleCounts = safeUsers.reduce((acc, u) => {
    if (u.role === "student") {
      if (u.branch === selectedBranch && u.semester === selectedSemester)
        acc.student += 1;
    } else {
      acc[u.role] = (acc[u.role] || 0) + 1;
    }
    return acc;
  }, { admin: 0, teacher: 0, student: 0 });

  const chartData = {
    labels: ["Admins", "Teachers", "Students"],
    datasets: [{
      label: "Users",
      data: [roleCounts.admin, roleCounts.teacher, roleCounts.student],
      backgroundColor: ["#3f51b5", "#f50057", "#ff9800"]
    }]
  };

  // ================= DASHBOARD TAB =================
  if (activeTab === "Dashboard") {
    return (
      <Box>
        <Typography variant="h5" mb={3}>Admin Dashboard</Typography>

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

  // ================= ADD + MANAGE USERS =================
  if (activeTab === "Add User" || activeTab === "Manage Users") {
    console.log("Rendering Manage Users with users:");
    
    return (
      <Box>
        
        <Typography variant="h5" mb={2}>{activeTab}</Typography>
        <Button variant="contained" onClick={handleOpen} sx={{ mb: 4 }}>Add User</Button>
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>Add New User</DialogTitle>
          <DialogContent sx={{ mb: 4   }}>
            <br></br>
            <TextField sx={{ mb: 3 }}
              label="Username"
              value={newUsername}
              onChange={e => setNewUsername(e.target.value)}
              error={Boolean(usernameError)}
              helperText={usernameError}
            />
            <br></br>
            <TextField sx={{ mb: 3 }}
              type="password"
              label="Password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              error={Boolean(passwordError)}
              helperText={passwordError}
            />
            <br></br>
            <Select value={newRole} onChange={e => setNewRole(e.target.value)} >
              
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="teacher">Teacher</MenuItem>
              <MenuItem value="student">Student</MenuItem>
            </Select>
            <br></br>
            <br></br>
            <div>
            <Button variant="contained" onClick={handleAddUser}disabled={loading} >Add</Button>{loading && (
          <CircularProgress
            size={24}
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              marginTop: '-12px',
              marginLeft: '-12px',
            }}
          />
        )}
             
            </div>  
          </DialogContent>
        </Dialog>
         <Snackbar
          open={openSnackbar}
          autoHideDuration={6000}
          onClose={handleClose}
          >
            <Alert
               onClose={handleClose}
               severity="success"
              variant="filled"
              sx={{ width: '100%' }}
              > 
            User updated successful!
          </Alert>
        </Snackbar>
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
                <TableRow key={u.id}>
                  <TableCell>{u.username}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>{u.semester || "-"}</TableCell>
                  <TableCell>{u.branch || "-"}</TableCell>
                  <TableCell>
                    <Button
                      color="error"
                      variant="contained"
                      onClick={() => handleDeleteClick(u.username)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Dialog open={openDialog} onClose={cancelDelete}>
          <DialogTitle>Confirm Delete</DialogTitle> 
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete this user?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={cancelDelete}>Cancel</Button>
            <Box sx={{ m: 1, position: 'relative' }}>
        <Button
          variant="contained"
          disabled={loading}
          onClick={confirmDelete}
        >
          Delete
        </Button>
        {loading && (
          <CircularProgress
            size={24}
            sx={{
          
              position: 'absolute',
              top: '50%',
              left: '50%',
              marginTop: '-12px',
              marginLeft: '-12px',
            }}
          />
        )}
      </Box>{loading && (
          <CircularProgress
            size={24}
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              marginTop: '-12px',
              marginLeft: '-12px',
            }}
          />
        )}
        
          </DialogActions>
        </Dialog>
        
      </Box>
    );
  }

  return <Typography>Welcome Admin</Typography>;
}