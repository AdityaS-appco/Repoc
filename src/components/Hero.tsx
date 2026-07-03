"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import { PERSONAL_INFO } from "@/lib/constants";

export const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayText(PERSONAL_INFO.role.substring(0, i));
      i++;
      if (i > PERSONAL_INFO.role.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-40 h-40 md:w-52 md:h-52 mb-8 rounded-full p-1 bg-gradient-to-tr from-primary to-accent"
      >
        <div className="w-full h-full rounded-full overflow-hidden border-4 border-background bg-background relative">
          <Image
            src="/profile.png"
            alt={PERSONAL_INFO.name}
            fill
            sizes="(max-width: 768px) 160px, 208px"
            className="object-cover"
            priority
          />
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
      >
        Aditya <span className="text-gradient">Singh</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="h-8 md:h-10 text-xl md:text-2xl text-secondary font-medium mb-8"
      >
        {displayText}<span className="animate-pulse border-r-2 border-primary ml-1" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="flex gap-6"
      >
        <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          <GithubIcon size={28} />
        </a>
        <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          <LinkedinIcon size={28} />
        </a>
        <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-primary transition-colors">
          <Mail size={28} />
        </a>
        <a href={PERSONAL_INFO.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          <Globe size={28} />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 animate-bounce"
      >
        <div className="w-6 h-10 rounded-full border-2 border-secondary/30 flex justify-center p-1">
          <div className="w-1 h-2 bg-secondary/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
