import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// GET /  -> connectivity check
export const pingServer = () => api.get("/");

// GET /allStudents -> full roster
export const fetchAllStudents = () => api.get("/allStudents");

// GET /getStudent?id= -> single student lookup
export const fetchStudentById = (rollno) =>
  api.get("/getStudent", { params: { id: rollno } });

// POST /addStudent -> enroll a new student
export const createStudent = (student) => api.post("/addStudent", student);

// POST /updateDays?id=&days= -> update attendance count
export const updateAttendanceDays = (rollno, days) =>
  api.post("/updateDays", null, { params: { id: rollno, days } });

// DELETE /deleteStudent?id= -> remove a student
export const removeStudent = (rollno) =>
  api.delete("/deleteStudent", { params: { id: rollno } });

export default api;
