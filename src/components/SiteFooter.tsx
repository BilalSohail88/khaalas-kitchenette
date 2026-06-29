import { motion } from "motion/react";
import { Heart, Instagram, MessageCircle } from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";
import sprig from "@/assets/floral-sprig.png";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border/70 bg-secondary/40">
      <motion.img
        src={sprig}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -top-10 left-6 w-24 opacity-80 -rotate-12 hidden sm:block"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 0.8, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
      />
      <motion.img
        src={sprig}
        alt=""
        aria-hidden
        className="pointer-events-none absolute -top-12 right-8 w-28 opacity-80 rotate-12 hidden sm:block"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 0.8, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
      />

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto max-w-6xl px-5 lg:px-8 py-14 text-center"
      >
        <motion.p variants={fadeUp} className="font-script text-3xl text-primary">Made with love,</motion.p>
        <motion.p variants={fadeUp} className="font-display text-xl mt-1">served with warmth — just like Khaala's kitchen.</motion.p>

        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <motion.a
            variants={fadeUp}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp {WHATSAPP_DISPLAY}
          </motion.a>
          <motion.a
            variants={fadeUp}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-3 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
          >
            <Instagram className="h-4 w-4" />
            @{INSTAGRAM_HANDLE}
          </motion.a>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-10 text-xs text-muted-foreground inline-flex items-center gap-1.5"
        >
          © {new Date().getFullYear()} Khaala's Kitchenette · Lahore
          <Heart className="h-3 w-3 fill-primary text-primary" />
        </motion.p>
      </motion.div>
    </footer>
  );
}
