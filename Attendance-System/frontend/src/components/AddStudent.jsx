import { useState } from "react";
import { createStudent } from "../services/api";

const initialForm = { rollno: "", name: "", days: "0" };

function AddStudent({ onChanged }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setConfirmation("");

    const rollno = Number(form.rollno);
    const days = Number(form.days || 0);

    if (!Number.isInteger(rollno) || rollno <= 0) {
      setError("Roll number must be a positive whole number.");
      return;
    }
    if (!form.name.trim()) {
      setError("Enter the student's name.");
      return;
    }
    if (!Number.isInteger(days) || days < 0) {
      setError("Starting days must be zero or more.");
      return;
    }

    setSubmitting(true);
    try {
      await createStudent({ rollno, name: form.name.trim(), days });
      setConfirmation(`Roll no. ${rollno} — ${form.name.trim()} added to the register.`);
      setForm(initialForm);
      onChanged();
    } catch (err) {
      const detail = err?.response?.data?.detail;
      setError(typeof detail === "string" ? detail : "Could not add this student. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <div className="card-heading">
        <h2>Enroll a Student</h2>
        <span className="card-subhead">Opens a fresh line in the register</span>
      </div>

      <form onSubmit={handleSubmit} className="stack-form">
        <label className="field">
          <span>Roll number</span>
          <input
            type="number"
            min="1"
            placeholder="e.g. 4"
            value={form.rollno}
            onChange={handleChange("rollno")}
          />
        </label>

        <label className="field">
          <span>Name</span>
          <input type="text" placeholder="Full name" value={form.name} onChange={handleChange("name")} />
        </label>

        <label className="field">
          <span>Starting days present</span>
          <input type="number" min="0" value={form.days} onChange={handleChange("days")} />
        </label>

        {error && <p className="banner banner-error">{error}</p>}
        {confirmation && <p className="banner banner-success">{confirmation}</p>}

        <button className="btn btn-brass" type="submit" disabled={submitting}>
          {submitting ? "Adding…" : "Add Student"}
        </button>
      </form>
    </section>
  );
}

export default AddStudent;
