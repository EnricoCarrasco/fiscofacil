"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Felipe Bernardo",
    role: "Empreendedor Digital",
    quote:
      "A Fisco Fácil transformou minha vida de freelancer. Antes eu perdia horas com papelada, agora é tudo automático. Recomendo demais!",
    image: "/images/testimonial-felipe.webp",
  },
  {
    name: "Ana Luísa Garcia",
    role: "Consultora de Marketing",
    quote:
      "O melhor custo-benefício que encontrei em contabilidade online. A plataforma é intuitiva e o time de contadores é muito competente.",
    image: "/images/testimonial-ana.webp",
  },
  {
    name: "Vitor de Sousa",
    role: "Dono de E-commerce",
    quote:
      "Migrei do MEI com a ajuda da Fisco Fácil e foi muito tranquilo. O suporte é excelente e sempre disponível quando preciso.",
    image: "/images/testimonial-vitor.webp",
  },
  {
    name: "Bruna Ricci",
    role: "Arquiteta e Empresária",
    quote:
      "Já tive problemas com outras contabilidades online. A Fisco Fácil foi a única que realmente entregou o que prometeu. Estou cliente há 2 anos.",
    image: "/images/testimonial-bruna.webp",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-primary-blue md:text-4xl">
            O que nossos clientes dizem
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
            Mais de 100 mil profissionais confiam na Fisco Fácil
          </p>
        </motion.div>

        <div className="relative mt-12">
          <div className="mx-auto max-w-3xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl bg-white p-8 shadow-sm md:p-12"
              >
                <Quote className="h-10 w-10 text-primary-green/30" />
                <p className="mt-4 text-lg leading-relaxed text-foreground/80 md:text-xl">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <Image
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-primary-blue">{testimonials[current].name}</p>
                    <p className="text-sm text-foreground/60">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-foreground/60 transition-colors hover:border-primary-blue hover:text-primary-blue"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current ? "w-8 bg-primary-green" : "w-2.5 bg-gray-300"
                  }`}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-foreground/60 transition-colors hover:border-primary-blue hover:text-primary-blue"
              aria-label="Próximo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
