/* =============================== Mobile Sidebar ================================ */
"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";

import { Button } from "@/components/ui/button";
import { SidebarContent } from "./sidebar-content";

/* =============================== Motion Variants ================================ */
const sidebarVariants: Variants = {
  hidden: { x: "-100%" },
  visible: {
    x: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    x: "-100%",
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] },
  },
};

export default function SidebarMobile() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 left-0 z-50 w-64 bg-primary"
          >
            <SidebarContent onNavigate={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
