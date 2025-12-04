import { Roboto } from "next/font/google";
import "./globals.css";
import MuiProvider from "../components/MuiProvider/MuiProvider";
import QuizProvider from "./context/QuizSessionContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "@/context/AuthContext";

const roboto = Roboto({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Math Skill Conquest | Math Skills Proficiency Test",
    template: "%s | Math Skill Conquest",
  },
  description:
    "Adaptive online math skills proficiency test for school students. Discover strengths, identify learning gaps, and get a personalised learning plan with topic-wise feedback.",
  icons: {
    icon: [
      { url: '/L.svg', type: 'image/svg+xml' },
      { url: '/LL.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/LL.png', type: 'image/png' },
    ],
    shortcut: ['/LL.png'],
  },
  openGraph: {
    title: "Math Skill Conquest | Math Skills Proficiency Test",
    description:
      "Adaptive online math skills proficiency test for school students. Discover strengths, identify learning gaps, and get a personalised learning plan with topic-wise feedback.",
    url: "https://math-skill-conquest.example.com",
    siteName: "Math Skill Conquest",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Math Skill Conquest | Math Skills Proficiency Test",
    description:
      "Quick diagnostic math test with detailed report, topic-wise analysis, and next-step recommendations for students.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.variable}`}>
        <AuthProvider>
          <QuizProvider>
            <MuiProvider>{children}</MuiProvider>
            <ToastContainer />
          </QuizProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
