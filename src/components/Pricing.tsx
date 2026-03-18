"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Padrão",
    price: "195",
    description: "Para quem está começando",
    highlighted: false,
    features: [
      "Abertura de empresa grátis",
      "Emissão de notas fiscais",
      "Cálculo de impostos",
      "Suporte por chat e e-mail",
      "Painel de controle online",
    ],
  },
  {
    name: "Melhor Custo-Benefício",
    price: "225",
    description: "O mais escolhido pelos clientes",
    highlighted: true,
    features: [
      "Tudo do plano Padrão",
      "Suporte prioritário multicanal",
      "Relatórios financeiros avançados",
      "Folha de pagamento inclusa",
      "Planejamento tributário",
      "Conta PJ digital",
    ],
  },
  {
    name: "Atendimento Dedicado",
    price: "369",
    description: "Para empresas em crescimento",
    highlighted: false,
    features: [
      "Tudo do plano anterior",
      "Contador dedicado exclusivo",
      "Consultoria tributária mensal",
      "Atendimento por telefone direto",
      "Integração com ERP",
      "Relatórios personalizados",
      "Prioridade máxima no suporte",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="planos" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-primary-blue md:text-4xl">
            Planos que cabem no seu bolso
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/70">
            Escolha o plano ideal para o momento da sua empresa
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative flex flex-col rounded-2xl border-2 p-8 ${
                plan.highlighted
                  ? "border-primary-green bg-white shadow-xl shadow-primary-green/10"
                  : "border-gray-100 bg-white"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary-green px-4 py-1 text-xs font-bold text-white">
                  MAIS POPULAR
                </div>
              )}
              <h3 className="text-lg font-bold text-primary-blue">{plan.name}</h3>
              <p className="mt-1 text-sm text-foreground/60">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-sm text-foreground/60">R$</span>
                <span className="text-4xl font-extrabold text-primary-blue">{plan.price}</span>
                <span className="text-sm text-foreground/60">/mês</span>
              </div>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-green" />
                    <span className="text-sm text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contato"
                className={`mt-8 block rounded-lg py-3 text-center font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-primary-green text-white hover:bg-accent-green"
                    : "border-2 border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white"
                }`}
              >
                Começar agora
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
