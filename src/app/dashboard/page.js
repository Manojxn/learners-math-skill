"use client";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation/Navigation.component";
import Footer from "@/components/Footer/Footer.component";
import { firebaseDatabase } from "@/backend/firebaseHandler";
import { ref, get } from "firebase/database";
import { User, BookOpen, Clock, Award, LogOut, ChevronRight } from "lucide-react";
import { Button, CircularProgress, Card, CardContent } from "@mui/material";
import Styles from "./Dashboard.module.css";

const Dashboard = () => {
    const { user, userData, loading, logout } = useAuth();
    const router = useRouter();
    const [reports, setReports] = useState(null);
    const [fetchingReports, setFetchingReports] = useState(true);

    useEffect(() => {
        if (!loading && !user) {
            router.replace("/");
        }
    }, [user, loading, router]);

    useEffect(() => {
        const fetchReports = async () => {
            if (user?.phoneNumber) {
                try {
                    // Standardize to 10 digits
                    const phoneNumber = user.phoneNumber.slice(-10);
                    const reportsRef = ref(firebaseDatabase, `NMD_2025/Reports/${phoneNumber}`);
                    const snapshot = await get(reportsRef);
                    if (snapshot.exists()) {
                        setReports(snapshot.val());
                    }
                } catch (error) {
                    console.error("Error fetching reports:", error);
                } finally {
                    setFetchingReports(false);
                }
            }
        };

        if (user) {
            fetchReports();
        }
    }, [user]);

    if (loading || !user) {
        return (
            <div className={Styles.loadingContainer}>
                <CircularProgress />
            </div>
        );
    }

    const handleLogout = async () => {
        await logout();
        router.replace("/");
    };

    return (
        <div className={Styles.pageWrapper}>
            <Navigation />

            <div className={Styles.dashboardContainer}>
                {/* Profile Section */}
                <section className={Styles.profileSection}>
                    <div className={Styles.profileHeader}>
                        <div className={Styles.avatar}>
                            <User size={40} color="white" />
                        </div>
                        <div className={Styles.profileInfo}>
                            <h1>{userData?.name || "Student"}</h1>
                            <p>{userData?.grade} • {userData?.schoolName}</p>
                        </div>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<LogOut size={18} />}
                            onClick={handleLogout}
                            className={Styles.logoutButton}
                        >
                            Sign Out
                        </Button>
                    </div>

                    <div className={Styles.statsGrid}>
                        <div className={Styles.statCard}>
                            <BookOpen className={Styles.statIcon} />
                            <div>
                                <h3>Assessment Status</h3>
                                <p>{reports ? "Completed" : "Not Started"}</p>
                            </div>
                        </div>
                        <div className={Styles.statCard}>
                            <Clock className={Styles.statIcon} />
                            <div>
                                <h3>Last Active</h3>
                                <p>{new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Reports Section */}
                <section className={Styles.reportsSection}>
                    <h2>Assessment History</h2>

                    {fetchingReports ? (
                        <div className={Styles.loader}><CircularProgress size={24} /></div>
                    ) : reports ? (
                        <Card className={Styles.reportCard}>
                            <CardContent className={Styles.reportContent}>
                                <div className={Styles.reportInfo}>
                                    <div className={Styles.reportIcon}>
                                        <Award size={24} />
                                    </div>
                                    <div>
                                        <h3>Math Skill Proficiency Test</h3>
                                        <p className={Styles.reportDate}>
                                            {new Date(reports.timestamp).toLocaleDateString()} • {new Date(reports.timestamp).toLocaleTimeString()}
                                        </p>
                                    </div>
                                </div>
                                <div className={Styles.reportScore}>
                                    <div className={Styles.scoreBadge}>
                                        {reports.summary.accuracyPercent}% Score
                                    </div>
                                    <Button
                                        endIcon={<ChevronRight />}
                                        onClick={() => router.push("/quiz/quiz-result")}
                                    >
                                        View Full Report
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className={Styles.emptyState}>
                            <img src="/empty-state.svg" alt="No assessments" className={Styles.emptyImage} />
                            {/* Fallback if image missing, just text */}
                            <p>You haven't taken the assessment yet.</p>
                            <Button
                                variant="contained"
                                className={Styles.startBtn}
                                onClick={() => router.push("/")}
                            >
                                Start Assessment
                            </Button>
                        </div>
                    )}
                </section>
            </div>

            <Footer />
        </div>
    );
};

export default Dashboard;
