import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState("default");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mediaQuery.matches || reducedMotion.matches) return;

    setEnabled(true);

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (target && target.closest) {
        if (target.closest('[data-cursor="view"]')) {
          setCursorVariant("view");
        } else if (target.closest("a, button, [role='button'], input, textarea, select")) {
          setCursorVariant("pointer");
        } else {
          setCursorVariant("default");
        }
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      {cursorVariant === "view" ? (
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.7, opacity: 0 }}
          className="px-3.5 py-1.5 rounded-full bg-[#121211] text-[#F6F4EF] border border-[#E8AD14]/70 text-[11px] font-semibold tracking-[0.18em] uppercase shadow-xl"
        >
          View
        </motion.div>
      ) : (
        <motion.div
          animate={{
            width: cursorVariant === "pointer" ? 36 : 14,
            height: cursorVariant === "pointer" ? 36 : 14,
            backgroundColor:
              cursorVariant === "pointer"
                ? "rgba(232, 173, 20, 0.22)"
                : "rgba(18, 18, 17, 0.75)",
            borderWidth: cursorVariant === "pointer" ? 1.5 : 0,
            borderColor: "rgba(232, 173, 20, 0.9)",
          }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="rounded-full"
        />
      )}
    </motion.div>
  );
}
