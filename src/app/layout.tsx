import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aditya Singh | Digital Growth & Automation Engineer",
  description: "Portfolio of Aditya Singh - Specializing in Digital Growth, Automation, and Web Infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased overflow-x-hidden">
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
          <div className="glass px-6 py-3 rounded-full flex gap-8 text-sm font-bold border border-white/5 shadow-2xl transition-all hover:border-primary/20">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </nav>
        {children}
        <footer className="py-12 px-4 text-center border-t border-white/5 bg-background">
          <p className="text-secondary text-sm">
            © 2026 Aditya Singh. Built with Next.js & Framer Motion.
          </p>
        </footer>
      </body>
    </html>
  );
}
