"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function MeiSection() {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 md:flex-row md:px-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex-1"
        >
          <span className="inline-block rounded-full bg-primary-green/10 px-4 py-1.5 text-sm font-semibold text-primary-green">
            Migração MEI
          </span>
          <h2 className="mt-4 text-3xl font-bold text-primary-blue md:text-4xl">
            Sua empresa precisa deixar de ser MEI?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            Se você faturou acima do limite do MEI ou precisa de sócios, a Fisco Fácil cuida de toda
            a migração para Microempresa (ME) de forma rápida e sem burocracia. Nossos especialistas
            garantem que a transição seja feita com segurança e sem interrupção das suas atividades.
          </p>
          <a
            href="#planos"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary-green px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-green"
          >
            Migrar agora <ArrowRight className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex-1"
        >
          <div className="relative mx-auto max-w-md">
            <Image
              src="/images/mei-specialist.webp"
              alt="Especialista Fisco Fácil segurando tablet"
              width={503}
              height={468}
              className="rounded-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
