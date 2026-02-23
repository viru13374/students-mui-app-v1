// src/Students.js
import React, { useState, useEffect } from "react";
import {
  Container,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
  Alert,
  Stack,
  FormControlLabel,
  Switch,
} from "@mui/material";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const [name, setName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [mobile, setMobile] = useState("");
  const [age, setAge] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  // --- Load students from localStorage on mount ---
  useEffect(() => {
    const saved = localStorage.getItem("students");
    if (saved) {
      try {
        setStudents(JSON.parse(saved));
      } catch {
        setStudents([]);
      }
    }
  }, []);

  // --- Save students to localStorage whenever changed ---
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const isFormValid = () => {
    return (
      name.trim() !== "" &&
      fatherName.trim() !== "" &&
      mobile.trim() !== "" &&
      /^\d+$/.test(age)
    );
  };

  const handleAddStudent = () => {
    if (!isFormValid()) return;
    const newStudent = {
      id: Date.now(), // unique id
      name,
      fatherName,
      mobile,
      age: parseInt(age),
      present: 0,
      absent: 0,
    };
    const updated = [...students, newStudent];
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated)); // save immediately
    setName(""); setFatherName(""); setMobile(""); setAge("");
    setOpenAdd(false);
    showSnackbar("Student added successfully!");
  };

  const handleDelete = (id) => {
    const updated = students.filter(s => s.id !== id);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
    showSnackbar("Student deleted", "info");
  };

  const markPresent = (id) => {
    const updated = students.map(s => s.id === id ? { ...s, present: s.present + 1 } : s);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  const markAbsent = (id) => {
    const updated = students.map(s => s.id === id ? { ...s, absent: s.absent + 1 } : s);
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));
  };

  return (
    <Container sx={{ mt: 4, backgroundColor: darkMode ? "#333" : "#fff", color: darkMode ? "#fff" : "#000", p: 3, borderRadius: 2 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <h2>Students List</h2>
        <FormControlLabel
          control={<Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />}
          label="Dark Mode"
        />
      </Stack>

      <Button variant="contained" sx={{ mb: 2 }} onClick={() => setOpenAdd(true)}>Add Student</Button>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Father's Name</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Present</TableCell>
              <TableCell>Absent</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center">No students added</TableCell>
              </TableRow>
            )}
            {students.map(student => (
              <TableRow key={student.id}>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.fatherName}</TableCell>
                <TableCell>{student.mobile}</TableCell>
                <TableCell>{student.age}</TableCell>
                <TableCell>
                  {student.present} <Button size="small" onClick={() => markPresent(student.id)}>Present</Button>
                </TableCell>
                <TableCell>
                  {student.absent} <Button size="small" onClick={() => markAbsent(student.id)}>Absent</Button>
                </TableCell>
                <TableCell>
                  <Button color="error" onClick={() => handleDelete(student.id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Student Dialog */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Add Student</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" value={name} onChange={e => setName(e.target.value)} fullWidth />
            <TextField label="Father's Name" value={fatherName} onChange={e => setFatherName(e.target.value)} fullWidth />
            <TextField label="Mobile" value={mobile} onChange={e => setMobile(e.target.value)} fullWidth />
            <TextField label="Age" type="number" value={age} onChange={e => setAge(e.target.value)} fullWidth />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddStudent} disabled={!isFormValid()}>Add</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}