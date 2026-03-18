"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "O que a Fisco Fácil faz?",
    answer:
      "A Fisco Fácil é um escritório de contabilidade 100% online. Cuidamos da abertura da sua empresa, emissão de notas fiscais, cálculo de impostos, folha de pagamento, obrigações acessórias e tudo mais que sua empresa precisa para ficar em dia com o fisco.",
  },
  {
    question: "Quanto custa abrir uma empresa pela Fisco Fácil?",
    answer:
      "A abertura da empresa é gratuita em todos os nossos planos. Você paga apenas a mensalidade do plano escolhido, que começa a partir de R$195/mês. Não há taxas ocultas ou custos adicionais para a abertura.",
  },
  {
    question: "A Fisco Fácil atende MEI?",
    answer:
      "Sim! Atendemos desde MEI até empresas de médio porte. Além disso, somos especialistas na migração de MEI para ME, caso sua empresa esteja crescendo e precise mudar de regime.",
  },
  {
    question: "Como funciona o atendimento?",
    answer:
      "Nosso atendimento é multicanal. Você pode falar conosco por chat na plataforma, WhatsApp, e-mail ou telefone, dependendo do seu plano. Nosso time de contadores especializados está sempre pronto para ajudar.",
  },
  {
    question: "Posso trocar de plano depois?",
    answer:
      "Sim, você pode fazer upgrade ou downgrade do seu plano a qualquer momento. A mudança entra em vigor no próximo ciclo de cobrança, sem multas ou taxas adicionais.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-primary-blue md:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Tire suas dúvidas sobre a Fisco Fácil
          </p>
        </motion.div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-gray-100 bg-white"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="pr-4 font-semibold text-primary-blue">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-foreground/40 transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 leading-relaxed text-foreground/70">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
