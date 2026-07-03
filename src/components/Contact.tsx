"use client";

import { motion } from "framer-motion";
import { PERSONAL_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass p-12 md:p-20 rounded-[3rem] text-center space-y-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -mr-32 -mt-32" />

        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
          Let's build the <span className="text-gradient">future</span> together.
        </h2>
        <p className="text-secondary max-w-xl mx-auto text-lg">
          Currently looking for new opportunities and collaborations. Whether you have a project in mind or just want to say hi, my inbox is always open.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-8">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            Get in Touch
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 glass text-foreground font-bold rounded-2xl hover:bg-white/5 transition-all hover:scale-105 active:scale-95 border border-white/10"
          >
            LinkedIn
          </a>
        </div>

        <div className="flex justify-center gap-8 pt-12 border-t border-white/5">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors">Github</a>
          <a href={PERSONAL_INFO.website} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors">Website</a>
          <span className="text-secondary/50">Based in {PERSONAL_INFO.location}</span>
        </div>
      </motion.div>
    </section>
  );
}
