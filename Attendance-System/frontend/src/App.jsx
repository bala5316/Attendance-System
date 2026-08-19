import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import StudentTable from "./components/StudentTable";
import AddStudent from "./components/AddStudent";
import StudentLookup from "./components/StudentLookup";
import { fetchAllStudents } from "./services/api";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStudents = useCallback(async () => {
    try {
      const res = await fetchAllStudents();
      setStudents(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch {
      setError("Could not load the roster. Is the server running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  return (
    <div className="page">
      <Navbar />
      <main className="content">
        <StudentTable students={students} loading={loading} error={error} onChanged={loadStudents} />
        <div className="two-col">
          <AddStudent onChanged={loadStudents} />
          <StudentLookup />
        </div>
      </main>
    </div>
  );
}

export default App;
