import "./globals.css";
import Particles from "../components/Particles";
import RevealController from "../components/RevealController";
import ScrollProgress from "../components/ScrollProgress";
import ScrollTopButton from "../components/ScrollTopButton";

export const metadata = {
  title: "Amir Aboshama | Full-Stack Developer",
  description:
    "Amir Aboshama — Full-Stack MERN Developer building React, Next.js and Node.js applications.",
  icons: {
    icon: "/images/Icons/leaf.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/css/all.min.css" />
      </head>
      <body className="font-sans antialiased overflow-x-hidden relative">
        <ScrollProgress />
        <Particles />
        {children}
        <ScrollTopButton />
        <RevealController />
      </body>
    </html>
  );
}
