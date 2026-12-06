import { motion, useReducedMotion } from "motion/react";

export interface AnimatedTextProps {
  text: string;
  direction?: "left" | "right";
  delay?: number;
}

export function AnimatedText({
  text,
  direction = "left",
  delay = 0,
}: AnimatedTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const offset = direction === "left" ? -18 : 18;

  return (
    <motion.span
      aria-hidden="true"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.045,
            delayChildren: shouldReduceMotion ? 0 : delay,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block"
          variants={{
            hidden: shouldReduceMotion ? {} : { opacity: 0, x: offset, y: 10 },
            visible: { opacity: 1, x: 0, y: 0 },
          }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
          {index < words.length - 1 ? " " : null}
        </motion.span>
      ))}
    </motion.span>
  );
}
