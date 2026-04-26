"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Curva editorial — easing rápido al inicio, asentamiento suave.
 * Equivalente a "expo-out" pero más contenido.
 */
const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EDITORIAL_EASE },
  },
};

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/**
 * Anima una zona de la página al entrar en viewport.
 * Una sola vez (`once: true`) para no marear si el usuario hace scroll arriba/abajo.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUpVariants}
      transition={{ delay, duration: 0.7, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Segundos entre cada hijo. 0.08 por defecto (cadencia editorial corta). */
  childDelay?: number;
};

/**
 * Contenedor que escalona la entrada de sus hijos. Cada hijo debe envolverse
 * en `<StaggerItem>` para heredar las variantes.
 */
export function Stagger({
  children,
  className,
  childDelay = 0.08,
}: StaggerProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: childDelay } },
      }}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
};

export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div className={cn(className)} variants={fadeUpVariants}>
      {children}
    </motion.div>
  );
}
