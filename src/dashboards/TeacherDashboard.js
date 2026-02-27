import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  Grid,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import DataTable from "../components/DataTable";
import { subjectData } from "../data/subjectData";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const USERS_API = "https://699d9dfd83e60a406a46ea85.mockapi.io/users";
const ATTENDANCE_API = "https://695201a33b3c518fca112cf3.mockapi.io/attendance";
const MARKS_API = "https://695201a33b3c518fca112cf3.mockapi.io/marks";

export default function TeacherDashboard({
  users = [],
  setUsers,
  attendanceRecords = [],
  setAttendanceRecords,
  marksRecords = [],
  setMarksRecords,
  activeTab,
  selectedSemester,
  setSelectedSemester
}) {

  const safeUsers = Array.isArray(users) ? users : [];
  const safeAttendance = Array.isArray(attendanceRecords) ? attendanceRecords : [];
  const safeMarks = Array.isArray(marksRecords) ? marksRecords : [];

  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentPassword, setNewStudentPassword] = useState("");
  const [newStudentBranch, setNewStudentBranch] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(subjectData[0]?.branch || "");

  const [attendanceStudent, setAttendanceStudent] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState("Present");

  const [openMarksDialog, setOpenMarksDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [marksData, setMarksData] = useState({});

  // ================= FILTER STUDENTS =================
  const students = useMemo(() =>
    safeUsers.filter(
      (u) =>
        u.role === "student" &&
        Number(u.semester) === Number(selectedSemester) &&
        u.branch === selectedBranch
    ),
    [safeUsers, selectedSemester, selectedBranch]
  );

  // ================= SUBJECTS =================
  const getSubjects = (branch, semester) => {
    const branchData = subjectData.find((b) => b.branch === branch);
    if (!branchData) return [];
    const semData = branchData.semesters.find(
      (s) => s.semester === String(semester)
    );
    return semData ? semData.subjects : [];
  };

  // ================= ADD STUDENT =================
  const handleAddStudent = async () => {
    if (!newStudentName || !newStudentPassword )
      return alert("All fields required");

    const newUser = {
      username: newStudentName,
      password: newStudentPassword,
      role: "student",
      semester: selectedSemester,
      branch: newStudentBranch
    };

    const res = await fetch(USERS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser)
    });

    const saved = await res.json();
    setUsers([...safeUsers, saved]);

    setNewStudentName("");
    setNewStudentPassword("");
    setNewStudentBranch("");
  };

  // ================= ADD ATTENDANCE =================
  const handleAddAttendance = async () => {
    if (!attendanceStudent) return alert("Select student");

    const newRecord = {
      student: attendanceStudent,
      status: attendanceStatus,
      date: new Date().toISOString().slice(0, 10),
      semester: selectedSemester,
      branch: selectedBranch
    };

    const res = await fetch(ATTENDANCE_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRecord)
    });

    const saved = await res.json();
    setAttendanceRecords([...safeAttendance, saved]);

    setAttendanceStudent("");
    setAttendanceStatus("Present");
  };

  // ================= OPEN MARKS =================
  const handleOpenMarks = (studentName) => {
    const studentObj = students.find((s) => s.username === studentName);
    if (!studentObj) return;

    const subjects = getSubjects(studentObj.branch, selectedSemester);

    const existingMarks = safeMarks.filter(
      (m) =>
        m.student === studentName &&
        Number(m.semester) === Number(selectedSemester)
    );

    const newData = {};
    subjects.forEach((sub) => {
      const found = existingMarks.find((m) => m.subjectCode === sub.code);
      newData[sub.code] = found ? found.marks : "";
    });

    setSelectedStudent(studentName);
    setMarksData(newData);
    setOpenMarksDialog(true);
  };

  // ================= SAVE MARKS =================
  const handleSaveMarks = async () => {
    const studentObj = students.find((s) => s.username === selectedStudent);
    if (!studentObj) return;

    const subjects = getSubjects(studentObj.branch, selectedSemester);

    for (let sub of subjects) {
      const record = {
        student: selectedStudent,
        semester: selectedSemester,
        branch: studentObj.branch,
        subjectCode: sub.code,
        subjectName: sub.name,
        marks: Number(marksData[sub.code] || 0)
      };

      const res = await fetch(MARKS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });

      const saved = await res.json();
      setMarksRecords((prev) => [...prev, saved]);
    }

    setOpenMarksDialog(false);
  };

  // ================= FILTERED ATTENDANCE =================
  const semesterAttendance = safeAttendance.filter(
    (a) =>
      Number(a.semester) === Number(selectedSemester) &&
      a.branch === selectedBranch &&
      students.some((s) => s.username === a.student)
  );

  // ================= FILTERED MARKS =================
  const semesterMarks = safeMarks.filter(
    (m) =>
      Number(m.semester) === Number(selectedSemester) &&
      m.branch === selectedBranch
  );

  // ================= CHARTS =================
  const attendanceChart = {
    labels: students.map((s) => s.username),
    datasets: [
      {
        label: "Present",
        data: students.map(
          (s) =>
            semesterAttendance.filter(
              (a) => a.student === s.username && a.status === "Present"
            ).length
        ),
        backgroundColor: "rgba(76,175,80,0.7)"
      },
      {
        label: "Absent",
        data: students.map(
          (s) =>
            semesterAttendance.filter(
              (a) => a.student === s.username && a.status === "Absent"
            ).length
        ),
        backgroundColor: "rgba(244,67,54,0.7)"
      }
    ]
  };

  const marksChart = {
    labels: students.length
      ? getSubjects(students[0].branch, selectedSemester).map((s) => s.name)
      : [],
    datasets: [
      {
        label: "Average Marks",
        data: students.length
          ? getSubjects(students[0].branch, selectedSemester).map((sub) => {
              const subjectMarks = semesterMarks.filter(
                (m) => m.subjectCode === sub.code
              );
              return subjectMarks.length
                ? subjectMarks.reduce((a, b) => a + b.marks, 0) / subjectMarks.length
                : 0;
            })
          : [],
        backgroundColor: "rgba(33,150,243,0.7)"
      }
    ]
  };

  // ================= RENDER =================

 if (activeTab === "Dashboard") {
  return (
    <Box>

      {/* 🔥 HEADER WITH DROPDOWNS */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Teacher Dashboard</Typography>

        <Box display="flex" gap={2}>
          {/* Branch Dropdown */}
          <Select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            {subjectData.map((b) => (
              <MenuItem key={b.branch} value={b.branch}>
                {b.branch}
              </MenuItem>
            ))}
          </Select>

          {/* Semester Dropdown */}
          <Select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            sx={{ minWidth: 150 }}
          >
            {[1, 2, 3, 4, 5, 6].map((sem) => (
              <MenuItem key={sem} value={sem}>
                Semester {sem}
              </MenuItem>
            ))}
          </Select>
        </Box>
      </Box>

      {/* CHARTS */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p:2 }}>
            <Typography mb={2}>Attendance Overview</Typography>
            <Bar data={attendanceChart} />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p:2 }}>
            <Typography mb={2}>Marks Overview</Typography>
            <Bar data={marksChart} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

  if (activeTab === "Attendance") {
    return (
      <Box>
        <Typography variant="h6" mb={2}>Attendance</Typography>

        <Box display="flex" gap={2} mb={3}>
          <Select
            value={attendanceStudent}
            onChange={(e) => setAttendanceStudent(e.target.value)}
            displayEmpty
          >
            <MenuItem value="">Select Student</MenuItem>
            {students.map((s) => (
              <MenuItem key={s.id} value={s.username}>
                {s.username}
              </MenuItem>
            ))}
          </Select>

          <Select
            value={attendanceStatus}
            onChange={(e) => setAttendanceStatus(e.target.value)}
          >
            <MenuItem value="Present">Present</MenuItem>
            <MenuItem value="Absent">Absent</MenuItem>
          </Select>

          <Button variant="contained" onClick={handleAddAttendance}>
            Add
          </Button>
        </Box>

        <DataTable
          data={semesterAttendance}
          columns={["student", "date", "status"]}
        />
      </Box>
    );
  }

  if (activeTab === "Add Student") {
    return (
      <Box>
        <Typography variant="h6" mb={2}>Add Student</Typography>

        <Box display="flex" gap={2} mb={3}>
  <TextField
    label="Username"
    value={newStudentName}
    onChange={(e) => setNewStudentName(e.target.value)}
  />

  <TextField
    label="Password"
    type="password"
    value={newStudentPassword}
    onChange={(e) => setNewStudentPassword(e.target.value)}
  />

  {/* ✅ ADD THIS */}
  <Select
    value={newStudentBranch}
    onChange={(e) => setNewStudentBranch(e.target.value)}
    displayEmpty
    sx={{ minWidth: 150 }}
  >
    <MenuItem value="">Select Branch</MenuItem>
    {subjectData.map((b) => (
      <MenuItem key={b.branch} value={b.branch}>
        {b.branch}
      </MenuItem>
    ))}
  </Select>

  <Button variant="contained" onClick={handleAddStudent}>
    Add
  </Button>
</Box>

        <DataTable
          data={students}
          columns={["username", "branch"]}
          actionColumn={{ label: "Add Marks", onClick: handleOpenMarks }}
        />
      </Box>
    );
  }

  if (activeTab === "Marks") {
    return (
      <Box>
        <Typography variant="h6" mb={2}>Manage Marks</Typography>

        <DataTable
          data={students}
          columns={["username", "branch"]}
          actionColumn={{ label: "Add / Edit Marks", onClick: handleOpenMarks }}
        />

        <Dialog open={openMarksDialog} onClose={() => setOpenMarksDialog(false)}>
          <DialogTitle>Add / Update Marks</DialogTitle>
          <DialogContent>
            {(() => {
              const studentObj = students.find(
                (s) => s.username === selectedStudent
              );
              if (!studentObj) return null;

              const subjects = getSubjects(
                studentObj.branch,
                selectedSemester
              );

              return subjects.map((sub) => (
                <TextField
                  key={sub.code}
                  label={`${sub.name} (${sub.code})`}
                  type="number"
                  fullWidth
                  sx={{ mb: 1 }}
                  value={marksData[sub.code] || ""}
                  onChange={(e) =>
                    setMarksData({
                      ...marksData,
                      [sub.code]: e.target.value
                    })
                  }
                />
              ));
            })()}
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setOpenMarksDialog(false)}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleSaveMarks}>
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    );
  }

  return <Typography>Select Tab</Typography>;
}