"use client";

import { motion } from "framer-motion";
import { Users, Award, MapPin } from "lucide-react";

const stats = [
  { icon: Users, value: "+1.200", label: "Especialistas contábeis" },
  { icon: Award, value: "+100.000", label: "Profissionais atendidos" },
  { icon: MapPin, value: "+50", label: "Cidades atendidas" },
];

export default function Stats() {
  return (
    <section className="bg-primary-blue py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-3 md:px-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center"
          >
            <stat.icon className="mx-auto h-10 w-10 text-accent-green" />
            <p className="mt-4 text-4xl font-extrabold text-white md:text-5xl">{stat.value}</p>
            <p className="mt-2 text-lg text-white/70">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
