"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Headphones, Building2, Gift } from "lucide-react";

const services = [
  {
    icon: Headphones,
    title: "Atendimento multicanal",
    description:
      "Chat, e-mail, telefone e WhatsApp. Fale com nossos contadores especializados pelo canal que preferir, quando precisar.",
    image: "/images/service-assessor.webp",
  },
  {
    icon: Building2,
    title: "Conta bancária digital PJ",
    description:
      "Abra sua conta PJ digital integrada com a contabilidade. Controle financeiro e contábil em um só lugar.",
    image: "/images/service-conta.webp",
  },
  {
    icon: Gift,
    title: "Benefícios exclusivos",
    description:
      "Descontos em certificado digital, sistemas de gestão, planos de saúde e outras soluções para sua empresa crescer.",
    image: "/images/service-beneficios.webp",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-primary-blue md:text-4xl">
            Escritório de contabilidade online feito para você
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
            Tudo o que sua empresa precisa em uma plataforma completa e digital
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:border-primary-green/30 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-blue/5 to-accent-green/10">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-green/10 transition-colors group-hover:bg-primary-green/20">
                  <service.icon className="h-7 w-7 text-primary-green" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-primary-blue">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-foreground/70">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
