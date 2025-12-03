"use client";
import TypeMCQ from "@/components/QuestionTypes/TypeMCQ/TypeMCQ.component";
import Styles from "./Quiz.module.css";
import TypeUserInput from "@/components/QuestionTypes/TypeUserInput/TypeUserInput.component";
import TypeTrueAndFalse from "@/components/QuestionTypes/TypeTrueAndFalse/TypeTrueAndFalse.component";
import { useContext, useEffect, useState, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { QuizSessionContext } from "../context/QuizSessionContext";
import { toast } from "react-toastify";
import getRandomInt from "../workload/GetRandomInt";
import GetGrade1Question from "@/questionBook/Grade1/GetGrade1Question";
import GetGrade2Question from "@/questionBook/Grade2/GetGrade2Question";
import GetGrade3Question from "@/questionBook/Grade3/GetGrade3Question";
import GetGrade4Question from "@/questionBook/Grade4/GetGrade4Question";
import GetGrade5Question from "@/questionBook/Grade5/GetGrade5Question";
import GetGrade6Question from "@/questionBook/Grade6/GetGrade6Question";
import GetGrade10Question from "@/questionBook/Grade10/GetGrade10Question";
import GetGrade7Question from "@/questionBook/Grade7/GetGrade7Question";
import GetGrade8Question from "@/questionBook/Grade8/GetGrade8Question";
import GetGrade9Question from "@/questionBook/Grade9/GetGrade9Question";
import Timer from "@/components/Timer/Timer.component";
import QuestionPalette from "@/components/QuestionPalette/QuestionPalette.component";


const Quiz = () => {
    const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
    const [questionPaper, setQuestionPaper] = useState([])
    const timeTakeRef = useRef(null);
    const router = useRouter();

    if (!QuizSessionContext) {
        router.replace("/");
        return
    }

    const [quizContext, setQuizContext] = useContext(QuizSessionContext);

    useEffect(() => {
        let gradeQuestionPaper = null;

        if (!quizContext.userDetails) {
            return
        }
        switch (quizContext.userDetails.grade) {
            case "Grade 1": {
                gradeQuestionPaper = { ...GetGrade1Question };
                break;
            }
            case "Grade 2": {
                gradeQuestionPaper = { ...GetGrade2Question };
                break;
            }
            case "Grade 3": {
                gradeQuestionPaper = { ...GetGrade3Question };
                break;
            }
            case "Grade 4": {
                gradeQuestionPaper = { ...GetGrade4Question };
                break;
            }
            case "Grade 5": {
                gradeQuestionPaper = { ...GetGrade5Question };
                break;
            }
            case "Grade 6": {
                gradeQuestionPaper = { ...GetGrade6Question };
                break;
            }
            case "Grade 7": {
                gradeQuestionPaper = { ...GetGrade7Question };
                break;
            }
            case "Grade 8": {
                gradeQuestionPaper = { ...GetGrade8Question };
                break;
            }
            case "Grade 9": {
                gradeQuestionPaper = { ...GetGrade9Question };
                break;
            }
            case "Grade 10": {
                gradeQuestionPaper = { ...GetGrade10Question };
                break;
            }
            default: {
                gradeQuestionPaper = { ...GetGrade1Question };
                break;
            }
        }

        let randomInt = getRandomInt(0, 9);
        const question1 = gradeQuestionPaper.q1[randomInt];
        randomInt = getRandomInt(0, 9);
        const question2 = gradeQuestionPaper.q2[randomInt];
        randomInt = getRandomInt(0, 9);
        const question3 = gradeQuestionPaper.q3[randomInt];
        randomInt = getRandomInt(0, 9);
        const question4 = gradeQuestionPaper.q4[randomInt];
        randomInt = getRandomInt(0, 9);
        const question5 = gradeQuestionPaper.q5[randomInt];
        randomInt = getRandomInt(0, 9);
        const question6 = gradeQuestionPaper.q6[randomInt];
        randomInt = getRandomInt(0, 9);
        const question7 = gradeQuestionPaper.q7[randomInt];
        randomInt = getRandomInt(0, 9);
        const question8 = gradeQuestionPaper.q8[randomInt];
        randomInt = getRandomInt(0, 9);
        const question9 = gradeQuestionPaper.q9[randomInt];
        randomInt = getRandomInt(0, 9);
        const question10 = gradeQuestionPaper.q10[randomInt];
        randomInt = getRandomInt(0, 9);
        const question11 = gradeQuestionPaper.q11[randomInt];
        randomInt = getRandomInt(0, 9);
        const question12 = gradeQuestionPaper.q12[randomInt];
        randomInt = getRandomInt(0, 9);
        const question13 = gradeQuestionPaper.q13[randomInt];
        randomInt = getRandomInt(0, 9);
        const question14 = gradeQuestionPaper.q14[randomInt];
        randomInt = getRandomInt(0, 9);
        const question15 = gradeQuestionPaper.q15[randomInt];
        randomInt = getRandomInt(0, 9);
        const question16 = gradeQuestionPaper.q16[randomInt];
        randomInt = getRandomInt(0, 9);
        const question17 = gradeQuestionPaper.q17[randomInt];
        randomInt = getRandomInt(0, 9);
        const question18 = gradeQuestionPaper.q18[randomInt];
        randomInt = getRandomInt(0, 9);
        const question19 = gradeQuestionPaper.q19[randomInt];
        randomInt = getRandomInt(0, 9);
        const question20 = gradeQuestionPaper.q20[randomInt];
        randomInt = getRandomInt(0, 9);
        const question21 = gradeQuestionPaper.q21[randomInt];
        randomInt = getRandomInt(0, 9);
        const question22 = gradeQuestionPaper.q22[randomInt];
        randomInt = getRandomInt(0, 9);
        const question23 = gradeQuestionPaper.q23[randomInt];
        randomInt = getRandomInt(0, 9);
        const question24 = gradeQuestionPaper.q24[randomInt];
        randomInt = getRandomInt(0, 9);
        const question25 = gradeQuestionPaper.q25[randomInt];
        randomInt = getRandomInt(0, 9);
        const question26 = gradeQuestionPaper.q26[randomInt];
        randomInt = getRandomInt(0, 9);
        const question27 = gradeQuestionPaper.q27[randomInt];
        randomInt = getRandomInt(0, 9);
        const question28 = gradeQuestionPaper.q28[randomInt];
        randomInt = getRandomInt(0, 9);
        const question29 = gradeQuestionPaper.q29[randomInt];
        randomInt = getRandomInt(0, 9);
        const question30 = gradeQuestionPaper.q30[randomInt];

        setQuestionPaper([question1, question2, question3, question4, question5, question6, question7, question8, question9, question10, question11, question12, question13, question14, question15, question16, question17, question18, question19, question20, question21, question22, question23, question24, question25, question26, question27, question28, question29, question30]);
    }, [quizContext])

    useEffect(() => {
        if (!quizContext.userDetails) {
            router.replace("/");
            toast.warning("Please start the assessment from home page");
            return
        }
    }, [quizContext.userDetails])

    const getTimeTaken = (time) => {
        timeTakeRef.current = time;
    }

    const handleTimerFinished = (time) => {
        // Auto-submit when timer finishes
        const currentQuestion = { ...questionPaper[activeQuestionIndex] }
        currentQuestion.timeTaken = time;

        const newQuestionPaper = [...questionPaper];
        newQuestionPaper[activeQuestionIndex] = currentQuestion;

        setQuizContext(state => ({ ...state, questionPaper: newQuestionPaper }));
        router.replace("quiz/quiz-result");
    }

    const handleNext = (answer, time) => {
        const currentQuestion = { ...questionPaper[activeQuestionIndex] }
        currentQuestion.userAnswer = answer;
        currentQuestion.timeTaken = time;

        const newQuestionPaper = [...questionPaper];
        newQuestionPaper[activeQuestionIndex] = currentQuestion;

        setQuestionPaper(newQuestionPaper);

        if ((activeQuestionIndex + 1) >= questionPaper.length) {
            setQuizContext(state => ({ ...state, questionPaper: newQuestionPaper }));
            router.replace("quiz/quiz-result");
            return;
        }
        setActiveQuestionIndex(activeQuestionIndex + 1)
    }

    const handlePrevious = () => {
        if (activeQuestionIndex > 0) {
            setActiveQuestionIndex(activeQuestionIndex - 1);
        }
    }

    const handleJumpToQuestion = (index) => {
        if (index >= 0 && index < questionPaper.length) {
            setActiveQuestionIndex(index);
        }
    }

    const handleMarkForReview = (answer) => {
        const currentQuestion = { ...questionPaper[activeQuestionIndex] }

        // Save the answer if provided
        if (answer !== undefined && answer !== null && answer !== "") {
            currentQuestion.userAnswer = answer;
        }

        // Toggle mark for review
        currentQuestion.markedForReview = !currentQuestion.markedForReview;

        const newQuestionPaper = [...questionPaper];
        newQuestionPaper[activeQuestionIndex] = currentQuestion;

        setQuestionPaper(newQuestionPaper);
    }

    // Create QuestionPalette using useMemo
    const paletteComponent = useMemo(() => (
        <QuestionPalette
            questions={questionPaper}
            activeQuestionIndex={activeQuestionIndex}
            onSelect={handleJumpToQuestion}
        />
    ), [questionPaper, activeQuestionIndex]);

    return (
        <div className={Styles.quizPageWrapper}>
            {/* Main Question Section */}
            <div className={Styles.questionSection}>
                {
                    questionPaper[activeQuestionIndex]?.type === "mcq" ?
                        <TypeMCQ
                            onClick={handleNext}
                            onPrevious={handlePrevious}
                            onMarkForReview={handleMarkForReview}
                            questionPaper={questionPaper}
                            activeQuestionIndex={activeQuestionIndex}
                            question={questionPaper[activeQuestionIndex].question}
                            topic={questionPaper[activeQuestionIndex].topic}
                            options={questionPaper[activeQuestionIndex].options}
                            grade={quizContext.userDetails?.grade}
                            timeTakeRef={timeTakeRef}
                            image={questionPaper[activeQuestionIndex].image}
                        /> : null
                }
                {
                    questionPaper[activeQuestionIndex]?.type === "userInput" ?
                        <TypeUserInput
                            onClick={handleNext}
                            onPrevious={handlePrevious}
                            onMarkForReview={handleMarkForReview}
                            questionPaper={questionPaper}
                            activeQuestionIndex={activeQuestionIndex}
                            question={questionPaper[activeQuestionIndex].question}
                            topic={questionPaper[activeQuestionIndex].topic}
                            grade={quizContext.userDetails?.grade}
                            timeTakeRef={timeTakeRef}
                        /> : null
                }
                {
                    questionPaper[activeQuestionIndex]?.type === "trueAndFalse" ?
                        <TypeTrueAndFalse
                            onClick={handleNext}
                            onPrevious={handlePrevious}
                            onMarkForReview={handleMarkForReview}
                            questionPaper={questionPaper}
                            activeQuestionIndex={activeQuestionIndex}
                            question={questionPaper[activeQuestionIndex].question}
                            topic={questionPaper[activeQuestionIndex].topic}
                            grade={quizContext.userDetails?.grade}
                            timeTakeRef={timeTakeRef}
                        /> : null
                }
            </div>

            {/* Sidebar with Timer and Palette */}
            <div className={Styles.sidebarSection}>
                <div className={Styles.timerSection}>
                    <Timer timerFinished={handleTimerFinished} getTimeTaken={getTimeTaken} />
                </div>
                <div className={Styles.paletteSection}>
                    {paletteComponent}
                </div>
            </div>
        </div>
    )
}

export default Quiz;