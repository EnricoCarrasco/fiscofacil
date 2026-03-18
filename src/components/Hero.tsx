"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FileCheck, Shield, Calculator, Headphones } from "lucide-react";

const features = [
  { icon: FileCheck, text: "Abertura de CNPJ gratuita" },
  { icon: Shield, text: "Contabilidade 100% digital" },
  { icon: Calculator, text: "Impostos calculados automaticamente" },
  { icon: Headphones, text: "Suporte especializado multicanal" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-blue via-secondary-blue to-primary-blue pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-green/10 via-transparent to-transparent" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 md:flex-row md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-3xl font-extrabold leading-tight text-white md:text-5xl md:leading-tight">
            Da abertura do CNPJ até a contabilidade completa, conte com a{" "}
            <span className="text-accent-green">Fisco Fácil</span>
          </h1>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-green/20">
                  <f.icon className="h-5 w-5 text-accent-green" />
                </div>
                <span className="text-sm text-white/90">{f.text}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#planos"
              className="rounded-lg bg-primary-green px-8 py-3.5 text-center font-semibold text-white shadow-lg transition-all hover:bg-accent-green hover:shadow-xl"
            >
              Abra sua empresa grátis
            </a>
            <a
              href="#servicos"
              className="rounded-lg border-2 border-white/30 px-8 py-3.5 text-center font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Conheça nossos serviços
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1"
        >
          <div className="relative mx-auto max-w-lg">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent-green/20 to-primary-blue/20 blur-2xl" />
            <Image
              src="/images/hero-founder.png"
              alt="Fundador da Fisco Fácil Contabilidade"
              width={600}
              height={600}
              className="relative rounded-2xl object-cover shadow-2xl"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
