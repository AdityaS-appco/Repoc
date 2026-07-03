"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-12"
      >
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Stack</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SKILLS.map((group, index) => (
            <div key={index} className="glass p-8 rounded-3xl space-y-6">
              <h3 className="text-lg font-bold text-primary">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className={cn(
                      "px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium transition-colors hover:border-primary/50"
                    )}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
