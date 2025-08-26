import "./globals.css";
import { JetBrains_Mono } from "next/font/google";

// Initialize the font
const geist = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Philkhana Sidharth",
  description: `P Sidharth is a passionate Computer Science undergrad and full-stack developer 
  with expertise in Next.js, Express, MongoDB and PostgreSQL/Prisma. Skilled in frontend and backend development, 
  Sidharth builds scalable web apps and brings a deep understanding of software engineering and UI/UX.`,
  keywords: [
    "Philkhana Sidharth",
    "P Sidharth",
    "Sidharth",
    "Siddharth",
    "Siddharth Philkhana",
    "Pilkhana Siddarth",
    "Pilkhana Siddharth",
    "Pilkhana Sidharth",
    "P Siddharth",
    "Philkhana Siddharth",
    "Philkhana",
    "P Sidharth developer",
    "Front-end developer",
    "Full-Stack developer",
    "Next.js developer",
    "React developer",
    "Full stack developer",
    "Python JavaScript developer",
    "Machine learning enthusiast",
    "Open source contributor",
    "Web development portfolio",
  ],
  authors: [{ name: "P Sidharth", url: "https://psidharth.dev" }],
  creator: "P Sidharth",
  openGraph: {
    title: "Philkhana Sidharth",
    description: `P Sidharth is a passionate Computer Science undergrad and full-stack developer 
  with expertise in Next.js, Express, MongoDB and PostgreSQL/Prisma. Skilled in frontend and backend development, 
  Sidharth builds scalable web apps and brings a deep understanding of software engineering and UI/UX.`,
    url: "https://psidharth.dev",
    siteName: "Philkhana Sidharth",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      
      <body>
        <div className={`${geist.className} bg-black`}>{children}</div>
      </body>
    </html>
  );
}
