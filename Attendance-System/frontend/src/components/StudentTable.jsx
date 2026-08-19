import { useState } from "react";
import TallyMarks from "./TallyMarks";
import { updateAttendanceDays, removeStudent } from "../services/api";

function StudentTable({ students, loading, error, onChanged }) {
  const [editingId, setEditingId] = useState(null);
  const [draftDays, setDraftDays] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [rowError, setRowError] = useState({ id: null, message: "" });

  const startEdit = (student) => {
    setEditingId(student.rollno);
    setDraftDays(String(student.days));
    setRowError({ id: null, message: "" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraftDays("");
  };

  const saveEdit = async (rollno) => {
    const parsed = Number(draftDays);
    if (!Number.isInteger(parsed) || parsed < 0) {
      setRowError({ id: rollno, message: "Enter a whole number of days." });
      return;
    }
    setBusyId(rollno);
    try {
      await updateAttendanceDays(rollno, parsed);
      setEditingId(null);
      onChanged();
    } catch {
      setRowError({ id: rollno, message: "Could not save. Try again." });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Remove roll no. ${student.rollno} — ${student.name} from the register?`
    );
    if (!confirmed) return;
    setBusyId(student.rollno);
    try {
      await removeStudent(student.rollno);
      onChanged();
    } catch {
      setRowError({ id: student.rollno, message: "Could not delete. Try again." });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="card roster-card">
      <div className="card-heading">
        <h2>Roster</h2>
        <span className="card-subhead">
          {loading ? "Loading…" : `${students.length} student${students.length === 1 ? "" : "s"} enrolled`}
        </span>
      </div>

      {error && <p className="banner banner-error">{error}</p>}

      {!loading && !error && students.length === 0 && (
        <p className="empty-state">No entries yet. Enroll a student below to open the register.</p>
      )}

      {students.length > 0 && (
        <div className="table-scroll">
          <table className="ledger-table">
            <thead>
              <tr>
                <th>Roll</th>
                <th>Name</th>
                <th>Attendance</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((st) => {
                const isEditing = editingId === st.rollno;
                const isBusy = busyId === st.rollno;
                const hasRowError = rowError.id === st.rollno;

                return (
                  <tr key={st.rollno}>
                    <td>
                      <span className="roll-stamp">{st.rollno}</span>
                    </td>
                    <td className="name-cell">{st.name}</td>
                    <td>
                      {isEditing ? (
                        <div className="edit-days">
                          <input
                            type="number"
                            min="0"
                            value={draftDays}
                            onChange={(e) => setDraftDays(e.target.value)}
                            className="days-input"
                            aria-label={`Attendance days for ${st.name}`}
                          />
                        </div>
                      ) : (
                        <div className="tally-cell">
                          <TallyMarks count={st.days} />
                          <span className="tally-number">{st.days}</span>
                        </div>
                      )}
                      {hasRowError && <p className="row-error">{rowError.message}</p>}
                    </td>
                    <td className="col-actions">
                      {isEditing ? (
                        <div className="action-group">
                          <button
                            className="btn btn-brass btn-small"
                            onClick={() => saveEdit(st.rollno)}
                            disabled={isBusy}
                          >
                            {isBusy ? "Saving…" : "Save"}
                          </button>
                          <button className="btn btn-ghost btn-small" onClick={cancelEdit} disabled={isBusy}>
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="action-group">
                          <button className="btn btn-ghost btn-small" onClick={() => startEdit(st)}>
                            Update
                          </button>
                          <button
                            className="btn btn-danger btn-small"
                            onClick={() => handleDelete(st)}
                            disabled={isBusy}
                          >
                            {isBusy ? "…" : "Delete"}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentTable;
