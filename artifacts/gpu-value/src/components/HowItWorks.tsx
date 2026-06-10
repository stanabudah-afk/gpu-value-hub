import { motion } from "framer-motion";
import { Search, Cpu, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "1. Search",
    description: "Enter any GPU model. We instantly pull real-time pricing and aggregate performance benchmarks.",
  },
  {
    icon: Cpu,
    title: "2. Analyze",
    description: "Our algorithm compares frames-per-dollar, feature sets, and market alternatives to calculate true value.",
  },
  {
    icon: CheckCircle,
    title: "3. Verdict",
    description: "Get a clear, objective recommendation on whether to buy, wait, or choose an alternative.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-secondary/30 border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight">Data-Driven Decisions</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            We don't do hype. We do math. Here is how we evaluate every card on the market.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative flex flex-col items-center text-center group"
            >
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-[1px] bg-gradient-to-r from-primary/50 to-transparent z-0"></div>
              )}
              <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary/20 bg-background text-primary shadow-lg transition-transform group-hover:scale-110 group-hover:border-primary/50 group-hover:glow-cyan mb-6">
                <step.icon className="h-10 w-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
