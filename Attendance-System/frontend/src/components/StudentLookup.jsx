import { useState } from "react";
import TallyMarks from "./TallyMarks";
import { fetchStudentById } from "../services/api";

function StudentLookup() {
  const [rollno, setRollno] = useState("");
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);
    setNotFound(false);

    const id = Number(rollno);
    if (!Number.isInteger(id) || id <= 0) {
      setError("Enter a valid roll number.");
      return;
    }

    setSearching(true);
    try {
      const res = await fetchStudentById(id);
      if (res.data && typeof res.data === "object" && "rollno" in res.data) {
        setResult(res.data);
      } else {
        setNotFound(true);
      }
    } catch {
      setError("Could not reach the register. Try again.");
    } finally {
      setSearching(false);
    }
  };

  return (
    <section className="card">
      <div className="card-heading">
        <h2>Look Up a Student</h2>
        <span className="card-subhead">Find a single entry by roll number</span>
      </div>

      <form onSubmit={handleSearch} className="lookup-form">
        <label className="field">
          <span>Roll number</span>
          <input
            type="number"
            min="1"
            placeholder="e.g. 2"
            value={rollno}
            onChange={(e) => setRollno(e.target.value)}
          />
        </label>
        <button className="btn btn-brass" type="submit" disabled={searching}>
          {searching ? "Searching…" : "Search"}
        </button>
      </form>

      {error && <p className="banner banner-error">{error}</p>}

      {notFound && (
        <p className="empty-state">No entry found for roll no. {rollno}.</p>
      )}

      {result && (
        <div className="lookup-result">
          <span className="roll-stamp roll-stamp-large">{result.rollno}</span>
          <div className="lookup-details">
            <p className="lookup-name">{result.name}</p>
            <div className="tally-cell">
              <TallyMarks count={result.days} />
              <span className="tally-number">{result.days} days present</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default StudentLookup;
