// src/App.js
import React, { useState, useEffect } from "react";
import LoginPage from "./LoginPage";
import AboutCollege from "./components/AboutCollege";
import AdminDashboard from "./dashboards/AdminDashboard";
import TeacherDashboard from "./dashboards/TeacherDashboard";
import StudentDashboard from "./dashboards/StudentDashboard";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import {
  Box,
  Button,
  AppBar,
  Toolbar,
  Typography,
  Dialog,
  IconButton
} from "@mui/material";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

// 🔥 YOUR API URLs
const USERS_API = "https://699d9dfd83e60a406a46ea85.mockapi.io/users";
const ATTENDANCE_API = "https://695201a33b3c518fca112cf3.mockapi.io/attendance";
const MARKS_API = "https://695201a33b3c518fca112cf3.mockapi.io/marks";

export default function App() {

  // ==============================
  // STATE MANAGEMENT
  // ==============================
  const [users, setUsers] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [marksRecords, setMarksRecords] = useState([]);

  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [openLogin, setOpenLogin] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // ==============================
  // THEME (DARK / LIGHT MODE)
  // ==============================
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#0D47A1" }
    }
  });

  // ==============================
  // FETCH DATA FROM API
  // ==============================
  useEffect(() => {
    fetchUsers();
    fetchAttendance();
    fetchMarks();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch(USERS_API);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Users fetch error:", err);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await fetch(ATTENDANCE_API);
      const data = await res.json();
      setAttendanceRecords(data);
    } catch (err) {
      console.error("Attendance fetch error:", err);
    }
  };

  const fetchMarks = async () => {
    try {
      const res = await fetch(MARKS_API);
      const data = await res.json();
      setMarksRecords(data);
    } catch (err) {
      console.error("Marks fetch error:", err);
    }
  };

  // ==============================
  // LOGIN SYSTEM
  // ==============================
  const handleLogin = (username, password) => {

    const userFromApi = users.find(
      (u) => u.username === username && u.password === password
    );

    if (userFromApi) {
      setCurrentUser(userFromApi);
      setActiveTab("Dashboard");
      setOpenLogin(false);
      return;
    }

    // Admin fallback
    if (username === "admin" && password === "admin123") {
      setCurrentUser({
        username: "admin",
        role: "admin"
      });
      setActiveTab("Dashboard");
      setOpenLogin(false);
      return;
    }

    alert("Invalid credentials");
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // ==============================
  // DASHBOARD AREA
  // ==============================
  if (currentUser) {

    let dashboardContent = null;

    if (currentUser.role === "admin") {
      dashboardContent = (
        <AdminDashboard
          users={users}
          setUsers={setUsers}
          activeTab={activeTab}
          selectedSemester={selectedSemester}
          setSelectedSemester={setSelectedSemester}
        />
      );
    }

    else if (currentUser.role === "teacher") {
      dashboardContent = (
        <TeacherDashboard
          users={users}
          attendanceRecords={attendanceRecords}
          setAttendanceRecords={setAttendanceRecords}
          marksRecords={marksRecords}
          setMarksRecords={setMarksRecords}
          activeTab={activeTab}
          selectedSemester={selectedSemester}
          setSelectedSemester={setSelectedSemester}
          setUsers={setUsers}
        />
      );
    }

    else if (currentUser.role === "student") {
      dashboardContent = (
        <StudentDashboard
          user={currentUser}
          attendanceRecords={attendanceRecords}
          marksRecords={marksRecords}
          activeTab={activeTab}
        />
      );
    }

    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box display="flex" height="100vh">
          <Sidebar
            user={currentUser}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            handleLogout={handleLogout}
          />
          <Box flex={1} p={3} overflow="auto">
            {dashboardContent}
          </Box>
        </Box>
      </ThemeProvider>
    );
  }

  // ==============================
  // HOME PAGE
  // ==============================
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            GOVERNMENT POLYTECHNIC GUNNAL
          </Typography>

          <IconButton
            color="inherit"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          <Button color="inherit" onClick={() => setOpenLogin(true)}>
            Login
          </Button>
        </Toolbar>
      </AppBar>

      <AboutCollege />
      <Footer />

      <Dialog open={openLogin} onClose={() => setOpenLogin(false)}>
        <LoginPage onLogin={handleLogin} />
      </Dialog>

    </ThemeProvider>
  );
}