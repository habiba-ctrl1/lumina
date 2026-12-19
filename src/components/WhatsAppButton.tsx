"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";


export default function WhatsAppButton() {
  const t = useTranslations("whatsapp");
  const [isHovered, setIsHovered] = useState(false);
  // Email only for now. To bring WhatsApp back, restore this file from git history.
  const CONTACT_URL = "mailto:infosaudieventmanagement@gmail.com?subject=Event%20enquiry";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5, type: "spring", stiffness: 300, damping: 20 }}
      data-wa-float className="fixed bottom-6 end-6 z-[120]"
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 8, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.95 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute end-16 top-1/2 -translate-y-1/2 bg-white text-neutral-800 text-[13px] font-medium px-4 py-2.5 border border-neutral-200/80 rounded-xl whitespace-nowrap pointer-events-none"
            style={{ boxShadow: "0 4px 12px -2px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)" }}
          >
            {t("chatWithUs")}
            <div className="absolute end-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-white rotate-45 border-r border-t border-neutral-200/80" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <a
        href={CONTACT_URL}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative flex items-center justify-center w-14 h-14 bg-[var(--primary)] text-white rounded-full transition-all duration-200 hover:scale-105"
        style={{
          boxShadow: "0 4px 12px rgba(13,107,78,0.3), 0 1px 3px rgba(0,0,0,0.1)",
        }}
        aria-label="Email us"
      >
        <Mail size={24} className="relative z-10" />
      </a>
    </motion.div>
  );
}
