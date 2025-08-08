// components/TypingIndicator.tsx
import { motion } from 'framer-motion';

const dotVariants = {
  initial: { y: 0 },
  animate: { y: -5, transition: { yoyo: Infinity, duration: 0.3 } }
};

export default function TypingIndicator() {
  return (
    <div className="flex items-center space-x-1 p-4">
      <motion.span className="w-2 h-2 bg-gray-400 rounded-full" variants={dotVariants} initial="initial" animate="animate" style={{ transitionDelay: '0s' }} />
      <motion.span className="w-2 h-2 bg-gray-400 rounded-full" variants={dotVariants} initial="initial" animate="animate" style={{ transitionDelay: '0.1s' }} />
      <motion.span className="w-2 h-2 bg-gray-400 rounded-full" variants={dotVariants} initial="initial" animate="animate" style={{ transitionDelay: '0.2s' }} />
    </div>
  );
}