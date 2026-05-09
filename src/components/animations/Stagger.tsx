import type { PropsWithChildren } from "react";
import { motion } from "framer-motion";
import { staggerContainer } from "../../animations/variants";

type StaggerProps = PropsWithChildren<{
  className?: string;
  once?: boolean;
}>;

export function Stagger({ children, className, once = true }: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}

