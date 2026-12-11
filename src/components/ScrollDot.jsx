import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function ScrollDot() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "96%"]);

  if (shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="scroll-dot hidden sm:block">
      <motion.i style={{ top }} />
    </div>
  );
}
