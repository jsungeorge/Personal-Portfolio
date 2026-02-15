"use client";

import { motion } from "framer-motion";
import { StatusBadge } from "./status-badge";
import { SocialLinks } from "./social-links";
import { SITE_CONFIG } from "@/lib/constants";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section className="py-24 md:py-32">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-6"
      >
        <motion.h1
          variants={item}
          className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
        >
          {SITE_CONFIG.name}
        </motion.h1>

        <motion.p
          variants={item}
          className="text-lg text-muted md:text-xl"
        >
          {SITE_CONFIG.program} @ {SITE_CONFIG.university}
        </motion.p>

        <motion.div variants={item}>
          <StatusBadge />
        </motion.div>

        <motion.div variants={item}>
          <SocialLinks />
        </motion.div>
      </motion.div>
    </section>
  );
}
