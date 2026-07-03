"use client";

import { motion } from "framer-motion";
import { PERSONAL_INFO, EDUCATION } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-secondary leading-relaxed">
            <p>
              I am a passionate <span className="text-foreground font-semibold">Computer Science Engineer</span> with a deep specialization in Digital Growth and Automated Workflows. My expertise lies in bridging the gap between technical infrastructure and market-driven growth.
            </p>
            <p>
              {PERSONAL_INFO.about}
            </p>
          </div>

          <div className="glass p-8 rounded-2xl space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span className="p-2 bg-primary/10 rounded-lg text-primary">🎓</span>
              Education
            </h3>
            <div>
              <h4 className="font-bold text-foreground">{EDUCATION.degree}</h4>
              <p className="text-sm text-secondary">{EDUCATION.school}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{EDUCATION.period}</span>
                <span className="text-sm font-medium">CGPA: {EDUCATION.cgpa}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-white/5">
              <p className="text-xs text-secondary italic">
                {EDUCATION.honor}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
