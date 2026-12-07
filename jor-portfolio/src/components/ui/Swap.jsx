import { motion } from "motion/react";
import { EASE } from "../../config";

/** A quick fade-up for content that changes *inside* a section (tabs, pickers). */
export default function Swap({ className = "", children, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
