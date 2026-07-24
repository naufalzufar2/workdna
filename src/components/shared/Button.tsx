"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

const VARIANT_STYLES: Record<string, string> = {
  primary:
    "bg-brand-blue text-white shadow-[0_8px_0_0_#3A5FD9] hover:shadow-[0_5px_0_0_#3A5FD9] active:shadow-[0_2px_0_0_#3A5FD9]",
  secondary:
    "bg-white text-[#2B2640] shadow-[0_6px_0_0_#E2E2F0] border-2 border-[#ECECF7] hover:shadow-[0_4px_0_0_#E2E2F0] active:shadow-[0_1px_0_0_#E2E2F0]",
  ghost: "bg-transparent text-[#6B6685] hover:bg-[#F1F1FA]",
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { y: 3 }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      className={`font-display inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 text-lg font-semibold transition-[box-shadow,transform] duration-150 disabled:opacity-50 disabled:pointer-events-none ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
