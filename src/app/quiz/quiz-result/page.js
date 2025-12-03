"use client";
import React, { useContext, useEffect, useState } from "react";
import Styles from "./QuizResult.module.css";
import Navigation from "@/components/Navigation/Navigation.component";
import { CheckCircle, XCircle, HelpCircle, Clock, Target, BookOpen, TrendingUp, BarChart3, FileText, X } from "lucide-react";
import { QuizSessionContext } from "../../context/QuizSessionContext";
import analyzeResponses from "@/app/workload/GenerateReport";
import Footer from "@/components/Footer/Footer.component";
import { ref, set } from "firebase/database";
import { firebaseDatabase } from "@/backend/firebaseHandler";
import { useRouter } from "next/navigation";
import { Button, Dialog, DialogTitle, DialogContent, IconButton } from "@mui/material";

const QuizResult = () => {

    const [quizSession, setQuizSession] = useContext(QuizSessionContext);
    const router = useRouter();
    const { summary, topicFeedback, perQuestionReport, learningPlanSummary } = analyzeResponses(quizSession?.questionPaper, quizSession?.userDetails?.grade);
    const notAttempted = summary.totalQuestions - summary.attempted;

    // Modal states
    const [topicModalOpen, setTopicModalOpen] = useState(false);
    const [questionModalOpen, setQuestionModalOpen] = useState(false);

    useEffect(() => {
        if (!quizSession?.questionPaper) {
            return;
        }
        const phoneNumber = quizSession?.userDetails?.phoneNumber ? quizSession.userDetails.phoneNumber.slice(-10) : "";
        const reportRef = ref(firebaseDatabase, `NMD_2025/Reports/${phoneNumber}`);
        set(reportRef, {
            summary,
            generalFeedbackStringified: JSON.stringify({
                topicFeedback,
                perQuestionReport,
                learningPlanSummary,
            }),
            timestamp: new Date().toISOString(),
        }).then(() => {
            console.log("Report saved successfully");
        }).catch((error) => {
            console.error("Error saving report:", error);
        });
    }, [quizSession.questionPaper]);

    const parseLearningPlan = (text) => {
        const parts = text.split("Time Tip:");
        const nextSteps = parts[0] ? parts[0].split("\n- ").filter(item => item.trim().length > 0) : [];
        return {
            intro: nextSteps[0]?.split("\n")[0] || "",
            steps: nextSteps.map(s => s.replace(nextSteps[0]?.split("\n")[0], "").trim()).filter(s => s),
            timeTips: parts[1] ? parts[1].split("\n- ").filter(item => item.trim().length > 0) : []
        };
    };

    const learningPlan = parseLearningPlan(learningPlanSummary);

    return (
        <div className={Styles.quizResultContainer}>
            <Navigation />

            <div className={Styles.quizResultContent}>

                {/* Hero Section */}
                <header className={Styles.heroSection}>
                    <div className={Styles.heroContent}>
                        <div className={Styles.userInfo}>
                            <span className={Styles.userName}>{quizSession?.userDetails?.name}</span>
                            <span className={Styles.divider}>•</span>
                            <span>{quizSession?.userDetails?.grade}</span>
                            <span className={Styles.divider}>•</span>
                            <span>{quizSession?.userDetails?.phoneNumber}</span>
                        </div>
                        <h1 className={Styles.mainTitle}>Quiz Results</h1>
                        <p className={Styles.subtitle}>Math Skill Report – Number Series</p>
                    </div>

                    <div className={Styles.scoreCard}>
                        <div className={Styles.scoreCircle}>
                            <svg viewBox="0 0 120 120" className={Styles.progressRing}>
                                <circle cx="60" cy="60" r="54" className={Styles.progressRingBg} />
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="54"
                                    className={Styles.progressRingFill}
                                    style={{
                                        strokeDasharray: `${(summary.accuracyPercent / 100) * 339.292} 339.292`
                                    }}
                                />
                            </svg>
                            <div className={Styles.scoreText}>
                                <div className={Styles.scorePercent}>{summary.accuracyPercent}%</div>
                                <div className={Styles.scoreLabel}>Accuracy</div>
                            </div>
                        </div>
                        <div className={Styles.scoreDetails}>
                            <div className={Styles.scoreItem}>
                                <span className={Styles.scoreValue}>{summary.correct}/{summary.attempted}</span>
                                <span className={Styles.scoreLabel}>Correct Answers</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <section className={Styles.statsSection}>
                    <div className={Styles.statCard}>
                        <div className={Styles.statIconWrapper}>
                            <CheckCircle className={Styles.statIcon} />
                        </div>
                        <div className={Styles.statContent}>
                            <div className={Styles.statValue}>{summary.correct}</div>
                            <div className={Styles.statLabel}>Correct</div>
                        </div>
                    </div>
                    <div className={Styles.statCard}>
                        <div className={`${Styles.statIconWrapper} ${Styles.wrongIcon}`}>
                            <XCircle className={Styles.statIcon} />
                        </div>
                        <div className={Styles.statContent}>
                            <div className={Styles.statValue}>{summary.wrong}</div>
                            <div className={Styles.statLabel}>Wrong</div>
                        </div>
                    </div>
                    <div className={Styles.statCard}>
                        <div className={`${Styles.statIconWrapper} ${Styles.skippedIcon}`}>
                            <HelpCircle className={Styles.statIcon} />
                        </div>
                        <div className={Styles.statContent}>
                            <div className={Styles.statValue}>{notAttempted}</div>
                            <div className={Styles.statLabel}>Not Attempted</div>
                        </div>
                    </div>
                    <div className={Styles.statCard}>
                        <div className={`${Styles.statIconWrapper} ${Styles.totalIcon}`}>
                            <Target className={Styles.statIcon} />
                        </div>
                        <div className={Styles.statContent}>
                            <div className={Styles.statValue}>{summary.totalQuestions}</div>
                            <div className={Styles.statLabel}>Total Questions</div>
                        </div>
                    </div>
                </section>

                {/* Action Buttons */}
                <section className={Styles.actionSection}>
                    <Button
                        className={Styles.actionButton}
                        onClick={() => setTopicModalOpen(true)}
                        startIcon={<BarChart3 />}
                    >
                        <div className={Styles.buttonContent}>
                            <span className={Styles.buttonTitle}>Topic Feedback</span>
                            <span className={Styles.buttonDesc}>View performance by topic</span>
                        </div>
                    </Button>
                    <Button
                        className={Styles.actionButton}
                        onClick={() => setQuestionModalOpen(true)}
                        startIcon={<FileText />}
                    >
                        <div className={Styles.buttonContent}>
                            <span className={Styles.buttonTitle}>Question-wise Performance</span>
                            <span className={Styles.buttonDesc}>Detailed question analysis</span>
                        </div>
                    </Button>
                </section>

                {/* Learning Plan */}
                <section className={Styles.learningSection}>
                    <div className={Styles.sectionHeader}>
                        <BookOpen className={Styles.sectionIcon} />
                        <h2 className={Styles.sectionTitle}>Your Learning Plan</h2>
                    </div>
                    <div className={Styles.learningCard}>
                        <p className={Styles.learningIntro}>{learningPlan.intro}</p>

                        {learningPlan.steps.length > 0 && (
                            <div className={Styles.learningBlock}>
                                <h3 className={Styles.learningSubtitle}>Next Steps</h3>
                                <ul className={Styles.learningList}>
                                    {learningPlan.steps.map((step, index) => (
                                        <li key={index}>{step}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {learningPlan.timeTips.length > 0 && (
                            <div className={Styles.learningBlock}>
                                <h3 className={Styles.learningSubtitle}>Time Tips</h3>
                                <ul className={Styles.learningList}>
                                    {learningPlan.timeTips.map((tip, index) => (
                                        <li key={index}>{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>

            </div>

            {/* Topic Feedback Modal */}
            <Dialog
                open={topicModalOpen}
                onClose={() => setTopicModalOpen(false)}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    className: Styles.modal
                }}
            >
                <DialogTitle className={Styles.modalHeader}>
                    <div className={Styles.modalTitleWrapper}>
                        <BarChart3 className={Styles.modalIcon} />
                        <span>Topic Feedback</span>
                    </div>
                    <IconButton onClick={() => setTopicModalOpen(false)} className={Styles.closeButton}>
                        <X size={20} />
                    </IconButton>
                </DialogTitle>
                <DialogContent className={Styles.modalContent}>
                    {Object.entries(topicFeedback).map(([topic, data]) => (
                        <div key={topic} className={Styles.topicCard}>
                            <div className={Styles.topicHeader}>
                                <h3 className={Styles.topicName}>{topic}</h3>
                                <div className={Styles.topicStats}>
                                    <span className={Styles.correctBadge}>✓ {data.correctCount}</span>
                                    <span className={Styles.wrongBadge}>✗ {data.wrongCount}</span>
                                </div>
                            </div>
                            <div className={Styles.progressBar}>
                                <div
                                    className={Styles.progressFill}
                                    style={{ width: `${(data.correctCount / (data.correctCount + data.wrongCount)) * 100}%` }}
                                />
                            </div>
                            <div className={Styles.feedbackGrid}>
                                <div className={Styles.feedbackItem}>
                                    <div className={Styles.feedbackHeader}>
                                        <TrendingUp size={16} />
                                        <span>What you're doing well</span>
                                    </div>
                                    <p>{data.positiveFeedback}</p>
                                </div>
                                <div className={Styles.feedbackItem}>
                                    <div className={Styles.feedbackHeader}>
                                        <Target size={16} />
                                        <span>What you can improve</span>
                                    </div>
                                    <p>{data.improvementFeedback}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </DialogContent>
            </Dialog>

            {/* Question-wise Performance Modal */}
            <Dialog
                open={questionModalOpen}
                onClose={() => setQuestionModalOpen(false)}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    className: Styles.modal
                }}
            >
                <DialogTitle className={Styles.modalHeader}>
                    <div className={Styles.modalTitleWrapper}>
                        <FileText className={Styles.modalIcon} />
                        <span>Question-wise Performance</span>
                    </div>
                    <IconButton onClick={() => setQuestionModalOpen(false)} className={Styles.closeButton}>
                        <X size={20} />
                    </IconButton>
                </DialogTitle>
                <DialogContent className={Styles.modalContent}>
                    <div className={Styles.questionList}>
                        {perQuestionReport.map((q, index) => (
                            <div key={q.questionId} className={Styles.questionItem}>
                                <div className={Styles.questionNumber}>Q{index + 1}</div>
                                <div className={Styles.questionDetails}>
                                    <p className={Styles.questionText}>{q.question}</p>
                                    <span className={Styles.topicBadge}>{q.topic}</span>
                                    <div className={Styles.answerSection}>
                                        <div className={Styles.answerRow}>
                                            <span className={Styles.answerLabel}>Correct Answer:</span>
                                            <span className={Styles.correctAnswer}>{q.correctAnswer}</span>
                                        </div>
                                        <div className={Styles.answerRow}>
                                            <span className={Styles.answerLabel}>Your Answer:</span>
                                            <span className={`${Styles.userAnswer} ${q.isCorrect ? Styles.correct : (q.attempted ? Styles.wrong : Styles.skipped)}`}>
                                                {q.userAnswer || "Not Attempted"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className={Styles.questionStatus}>
                                    <div className={`${Styles.statusBadge} ${q.isCorrect ? Styles.statusCorrect : (q.attempted ? Styles.statusWrong : Styles.statusSkipped)}`}>
                                        {q.isCorrect ? <CheckCircle size={16} /> : (q.attempted ? <XCircle size={16} /> : <HelpCircle size={16} />)}
                                        <span>{q.isCorrect ? "Correct" : (q.attempted ? "Wrong" : "Skipped")}</span>
                                    </div>
                                    <div className={Styles.timeInfo}>
                                        <Clock size={14} />
                                        <span>{q.timeTaken !== null ? `${q.timeTaken}s` : "N/A"}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>

            <Footer />
        </div>
    );
};

export default QuizResult;
