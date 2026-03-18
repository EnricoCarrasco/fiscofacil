"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const benefits = [
  "Emissão automática de notas fiscais",
  "Cálculo e envio de guias de impostos",
  "Folha de pagamento e pró-labore",
  "Relatórios financeiros em tempo real",
  "Declarações e obrigações acessórias",
  "Planejamento tributário personalizado",
];

export default function Benefits() {
  return (
    <section id="sobre" className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 md:flex-row md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl">
            <Image
              src="/images/specialist-daniela.webp"
              alt="Especialista Fisco Fácil sorrindo"
              width={379}
              height={376}
              className="w-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <h2 className="text-3xl font-bold text-primary-blue md:text-4xl">
            Controle fiscal e rotinas contábeis resolvidos
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            Com a Fisco Fácil, você não precisa se preocupar com burocracia. Cuidamos de todas as
            obrigações contábeis, fiscais e trabalhistas da sua empresa.
          </p>
          <ul className="mt-8 space-y-4">
            {benefits.map((b, i) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <CheckCircle className="h-5 w-5 shrink-0 text-primary-green" />
                <span className="text-foreground/80">{b}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
