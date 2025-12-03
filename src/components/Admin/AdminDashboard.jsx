"use client";

import { useRouter } from "next/navigation";
import styles from "./Admin.module.css";

export default function AdminDashboard() {
  const router = useRouter();

  const handleLogout = () => {
    // TODO: Clear auth/session if using Firebase or your own auth
    router.push("/admin-login");
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.dashboardContainer}>
        <h1>Admin Dashboard</h1>
        <p>Welcome, Admin!</p>

        <button className={styles.logoutButton} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
