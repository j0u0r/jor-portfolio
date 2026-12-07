import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "../ui/Reveal";
import SoonBadge from "../ui/SoonBadge";
import MenuButton from "./MenuButton";
import ThemeSwitcher from "./ThemeSwitcher";
import { EASE } from "../../config";

/**
 * Full-screen menu for small screens. Headless UI's Dialog traps focus, closes
 * on Escape and hides the page behind it from screen readers; Motion fades it.
 */
export default function MobileMenu({ open, onClose, sections, activeId, goToId }) {
  return (
    <AnimatePresence>
      {open && (
        <Dialog static open onClose={onClose} className="relative z-[60] md:hidden">
          <motion.div
            className="fixed inset-0 bg-ink/95 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4, ease: EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.3, ease: EASE } }}
          >
            <DialogPanel className="flex h-full flex-col">
              <div className="flex h-16 items-center justify-end gap-4 px-5">
                <DialogTitle className="sr-only">Sections</DialogTitle>
                <ThemeSwitcher />
                <MenuButton open onClick={onClose} />
              </div>
              <ul className="flex flex-1 flex-col justify-center space-y-5 px-8 pb-16">
                {sections.map((s, i) => (
                  <Reveal as="li" key={s.id} delay={i * 0.06 - 0.3} y={16}>
                    <button
                      disabled={s.disabled}
                      onClick={() => {
                        onClose();
                        goToId(s.id);
                      }}
                      className={`flex items-center gap-3 font-display text-4xl font-extrabold tracking-tight disabled:cursor-not-allowed ${
                        s.disabled ? "text-fg/25" : s.id === activeId ? "text-accent" : "text-fg/85"
                      }`}
                    >
                      {s.label}
                      {s.disabled && <SoonBadge className="px-2 py-0.5 text-[10px]" />}
                    </button>
                  </Reveal>
                ))}
              </ul>
            </DialogPanel>
          </motion.div>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
