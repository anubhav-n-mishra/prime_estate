import { motion } from "framer-motion";

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  delay?: number;
}

export function StatCard({ icon, value, label, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
    >
      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mb-4">
        {icon}
      </div>
      <div className="text-3xl font-bold text-foreground mb-2">{value}</div>
      <div className="text-muted-foreground">{label}</div>
    </motion.div>
  );
}
