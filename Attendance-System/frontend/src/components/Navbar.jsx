import { useEffect, useState } from "react";
import { pingServer } from "../services/api";

function Navbar() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let cancelled = false;
    pingServer()
      .then(() => !cancelled && setStatus("online"))
      .catch(() => !cancelled && setStatus("offline"));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <header className="navbar">
      <div className="navbar-title">
        <span className="navbar-eyebrow">Roll Book</span>
        <h1>Attendance Register</h1>
      </div>
      <div className={`status-stamp status-${status}`}>
        <span className="status-dot" />
        {status === "checking" && "Checking server…"}
        {status === "online" && "Server connected"}
        {status === "offline" && "Server unreachable"}
      </div>
    </header>
  );
}

export default Navbar;
